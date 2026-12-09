import {
	getResumeProfile,
	getResumeProjects,
	resumeData,
	type LocalizedList,
	type LocalizedText,
	type ResumeLocale,
	type ResumeSkillGroupId,
	type ResumeTheme,
} from "~/data/resume";

export interface ResumeExportLabels {
	photoAlt: string;
	summary: string;
	experience: string;
	projects: string;
	skills: string;
	languages: string;
	links: string;
	education: string;
	certifications: string;
	technologies: string;
	skillGroups: Record<ResumeSkillGroupId, string>;
}

interface ResumeExportOptions {
	locale: ResumeLocale;
	theme: ResumeTheme;
	labels: ResumeExportLabels;
	siteUrl: string;
}

const localize = (value: LocalizedText, locale: ResumeLocale) => value[locale];
const localizeList = (value: LocalizedList, locale: ResumeLocale) =>
	value[locale];

export function createResumeText(
	locale: ResumeLocale,
	labels: ResumeExportLabels,
	siteUrl: string,
): string {
	const profile = getResumeProfile(siteUrl);
	const projects = getResumeProjects(siteUrl);
	const lines = [
		profile.name,
		localize(profile.headline, locale),
		[
			localize(profile.location, locale),
			profile.email,
			profile.phone,
			profile.website,
		].join(" | "),
		"",
		labels.summary.toUpperCase(),
		localize(resumeData.summary, locale),
		"",
		labels.experience.toUpperCase(),
	];

	for (const item of resumeData.experience) {
		lines.push(
			`${localize(item.role, locale)} | ${localize(item.organization, locale)} | ${localize(item.period, locale)}`,
			localize(item.location, locale),
			...localizeList(item.details, locale).map(
				(detail) => `- ${detail}`,
			),
			"",
		);
	}

	lines.push(labels.projects.toUpperCase());
	for (const project of projects) {
		lines.push(
			`${project.name} | ${localize(project.role, locale)} | ${localize(project.period, locale)}`,
			localize(project.description, locale),
			`${labels.technologies}: ${project.technologies.join(", ")}`,
			...(project.url ? [project.url] : []),
			"",
		);
	}

	lines.push(labels.skills.toUpperCase());
	for (const group of resumeData.skillGroups) {
		lines.push(
			`${labels.skillGroups[group.label]}: ${group.skills.join(", ")}`,
		);
	}

	lines.push("", labels.languages.toUpperCase());
	for (const language of resumeData.languages) {
		lines.push(
			`${localize(language.name, locale)} — ${localize(language.proficiency, locale)}`,
		);
	}

	const featuredLinks = profile.links.filter((link) => link.featured);
	if (featuredLinks.length) {
		lines.push("", labels.links.toUpperCase());
		for (const link of featuredLinks) {
			lines.push(`${link.label}: ${link.url}`);
		}
	}

	if (resumeData.education.length) {
		lines.push("", labels.education.toUpperCase());
		for (const item of resumeData.education) {
			lines.push(
				`${localize(item.qualification, locale)} | ${localize(item.institution, locale)} | ${localize(item.period, locale)}`,
			);
			if (item.details) lines.push(localize(item.details, locale));
		}
	}

	if (resumeData.certifications.length) {
		lines.push("", labels.certifications.toUpperCase());
		for (const item of resumeData.certifications) {
			lines.push(
				`${localize(item.name, locale)} | ${localize(item.issuer, locale)} | ${item.year}`,
			);
		}
	}

	return lines.join("\n").trimEnd();
}

export async function createResumeDocx({
	locale,
	theme,
	labels,
	siteUrl,
}: ResumeExportOptions): Promise<Blob> {
	const { AlignmentType, Document, ImageRun, Packer, Paragraph, TextRun } =
		await import("docx");
	const profile = getResumeProfile(siteUrl);
	const projects = getResumeProjects(siteUrl);
	const isRtl = locale === "ar";
	const alignment = isRtl ? AlignmentType.RIGHT : AlignmentType.LEFT;
	const font = isRtl ? "Arial" : "Aptos";
	const colors =
		theme === "dark"
			? {
					page: "171B20",
					ink: "F2F4F6",
					muted: "B7C0C8",
					accent: "FF9A7C",
				}
			: {
					page: "FFFEFA",
					ink: "1D2724",
					muted: "5A6862",
					accent: "BB4F35",
				};
	const paragraphs = [] as InstanceType<typeof Paragraph>[];

	function addParagraph(
		text: string,
		options: {
			bold?: boolean;
			size?: number;
			color?: string;
			after?: number;
			bullet?: boolean;
		} = {},
	) {
		paragraphs.push(
			new Paragraph({
				alignment,
				bidirectional: isRtl,
				spacing: { after: options.after ?? 120 },
				...(options.bullet ? { bullet: { level: 0 } } : {}),
				children: [
					new TextRun({
						text,
						bold: options.bold,
						color: options.color ?? colors.ink,
						font,
						boldComplexScript: options.bold,
						rightToLeft: isRtl,
						size: options.size ?? 19,
						sizeComplexScript: options.size ?? 19,
					}),
				],
			}),
		);
	}

	function addSectionHeading(text: string) {
		addParagraph(text.toUpperCase(), {
			bold: true,
			color: colors.accent,
			size: 23,
			after: 100,
		});
	}

	if (profile.photo.trim()) {
		const photoUrl = new URL(profile.photo, window.location.origin);
		if (photoUrl.origin !== window.location.origin) {
			throw new Error("Resume portraits must be stored on this website.");
		}

		const photoPath = photoUrl.pathname.toLowerCase();
		const imageType = photoPath.endsWith(".png")
			? "png"
			: photoPath.endsWith(".jpg") || photoPath.endsWith(".jpeg")
				? "jpg"
				: undefined;

		if (!imageType) {
			throw new Error("Resume portraits must be PNG or JPEG files.");
		}

		const response = await fetch(photoUrl);
		if (!response.ok) {
			throw new Error(
				"The configured resume portrait could not be loaded.",
			);
		}

		const imageData = new Uint8Array(await response.arrayBuffer());
		paragraphs.push(
			new Paragraph({
				alignment,
				bidirectional: isRtl,
				spacing: { after: 160 },
				children: [
					new ImageRun({
						data: imageData,
						type: imageType,
						transformation: { width: 84, height: 84 },
						altText: {
							name: labels.photoAlt,
							description: labels.photoAlt,
						},
					}),
				],
			}),
		);
	}

	addParagraph(profile.name, {
		bold: true,
		color: colors.accent,
		size: 42,
		after: 70,
	});
	addParagraph(localize(profile.headline, locale), {
		bold: true,
		size: 25,
		after: 110,
	});
	addParagraph(
		[
			localize(profile.location, locale),
			profile.email,
			profile.phone,
			profile.website,
		].join("  |  "),
		{ color: colors.muted, size: 16, after: 220 },
	);

	addSectionHeading(labels.summary);
	addParagraph(localize(resumeData.summary, locale), {
		color: colors.muted,
		after: 220,
	});

	addSectionHeading(labels.experience);
	for (const item of resumeData.experience) {
		addParagraph(
			`${localize(item.role, locale)}  |  ${localize(item.period, locale)}`,
			{ bold: true, size: 21, after: 60 },
		);
		addParagraph(
			`${localize(item.organization, locale)}  ·  ${localize(item.location, locale)}`,
			{ color: colors.muted, size: 16, after: 90 },
		);
		for (const detail of localizeList(item.details, locale)) {
			addParagraph(detail, {
				color: colors.muted,
				size: 17,
				bullet: true,
				after: 55,
			});
		}
		addParagraph("", { after: 80 });
	}

	addSectionHeading(labels.projects);
	for (const project of projects) {
		addParagraph(
			`${project.name}  |  ${localize(project.period, locale)}`,
			{ bold: true, size: 21, after: 50 },
		);
		addParagraph(localize(project.role, locale), {
			color: colors.accent,
			size: 17,
			after: 65,
		});
		addParagraph(localize(project.description, locale), {
			color: colors.muted,
			size: 17,
			after: 60,
		});
		addParagraph(
			`${project.technologies.join("  ·  ")}${project.url ? `  ·  ${project.url}` : ""}`,
			{ color: colors.muted, size: 15, after: 160 },
		);
	}

	addSectionHeading(labels.skills);
	for (const group of resumeData.skillGroups) {
		addParagraph(
			`${labels.skillGroups[group.label]}: ${group.skills.join(", ")}`,
			{ color: colors.muted, size: 17, after: 75 },
		);
	}

	addSectionHeading(labels.languages);
	for (const language of resumeData.languages) {
		addParagraph(
			`${localize(language.name, locale)} — ${localize(language.proficiency, locale)}`,
			{ color: colors.muted, size: 17, after: 75 },
		);
	}

	const featuredLinks = profile.links.filter((link) => link.featured);
	if (featuredLinks.length) {
		addSectionHeading(labels.links);
		for (const link of featuredLinks) {
			addParagraph(`${link.label}: ${link.url}`, {
				color: colors.muted,
				size: 16,
				after: 65,
			});
		}
	}

	if (resumeData.education.length) {
		addSectionHeading(labels.education);
		for (const item of resumeData.education) {
			addParagraph(
				`${localize(item.qualification, locale)}  |  ${localize(item.institution, locale)}  |  ${localize(item.period, locale)}`,
				{ color: colors.muted, size: 17 },
			);
			if (item.details) addParagraph(localize(item.details, locale));
		}
	}

	if (resumeData.certifications.length) {
		addSectionHeading(labels.certifications);
		for (const item of resumeData.certifications) {
			addParagraph(
				`${localize(item.name, locale)}  |  ${localize(item.issuer, locale)}  |  ${item.year}`,
				{ color: colors.muted, size: 17 },
			);
			if (item.url)
				addParagraph(item.url, { color: colors.muted, size: 16 });
		}
	}

	const doc = new Document({
		title: `${profile.name} — CV`,
		creator: profile.name,
		description: localize(resumeData.summary, locale),
		background: { color: colors.page },
		sections: [
			{
				properties: {
					page: {
						size: { width: 11906, height: 16838 },
						margin: {
							top: 760,
							right: 820,
							bottom: 760,
							left: 820,
						},
					},
				},
				children: paragraphs,
			},
		],
	});

	return Packer.toBlob(doc);
}
