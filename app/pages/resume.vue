<script setup lang="ts">
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import ResumeDocument from "~/components/resume/ResumeDocument.vue";
import type { ResumeExportLabels } from "~/utils/resumeExport";
import { createResumeDocx, createResumeText } from "~/utils/resumeExport";
import type { ResumeLocale, ResumeTheme } from "~/data/resume";

const { t, locale } = useI18n();
const siteConfig = useSiteConfig();
const currentLocale = computed<ResumeLocale>(() => {
	if (locale.value === "ar" || locale.value === "fr") return locale.value;
	return "en";
});
const theme = ref<ResumeTheme>("light");
const isPreparingDocx = ref(false);
const exportError = ref("");

const exportLabels = computed<ResumeExportLabels>(() => ({
	photoAlt: t("resume.photoAlt"),
	summary: t("resume.sections.summary"),
	experience: t("resume.sections.experience"),
	projects: t("resume.sections.projects"),
	skills: t("resume.sections.skills"),
	languages: t("resume.sections.languages"),
	links: t("resume.sections.links"),
	education: t("resume.sections.education"),
	certifications: t("resume.sections.certifications"),
	technologies: t("resume.technologies"),
	skillGroups: {
		frontend: t("resume.skillGroups.frontend"),
		backend: t("resume.skillGroups.backend"),
		design: t("resume.skillGroups.design"),
		systems: t("resume.skillGroups.systems"),
	},
}));

useSeoMeta({
	title: () => t("resume.seoTitle"),
	description: () => t("resume.description"),
	ogTitle: () => t("resume.seoTitle"),
	ogDescription: () => t("resume.description"),
});

function downloadBlob(blob: Blob, filename: string) {
	const objectUrl = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = objectUrl;
	link.download = filename;
	document.body.append(link);
	link.click();
	link.remove();
	window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

function downloadTxt() {
	exportError.value = "";
	const content = createResumeText(
		currentLocale.value,
		exportLabels.value,
		siteConfig.url,
	);
	const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
	downloadBlob(blob, `islam-ahmed-cv-${currentLocale.value}.txt`);
}

async function downloadDocx() {
	isPreparingDocx.value = true;
	exportError.value = "";

	try {
		const blob = await createResumeDocx({
			locale: currentLocale.value,
			theme: theme.value,
			labels: exportLabels.value,
			siteUrl: siteConfig.url,
		});
		downloadBlob(blob, `islam-ahmed-cv-${currentLocale.value}.docx`);
	} catch (error) {
		console.error("Unable to export the resume as a DOCX file.", error);
		exportError.value = t("resume.exportError");
	} finally {
		isPreparingDocx.value = false;
	}
}

function printResume() {
	window.print();
}
</script>

<template>
	<div class="resume-page">
		<div
			class="resume-page__inner mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16"
		>
			<header class="resume-page__intro">
				<p class="resume-page__eyebrow">
					<span aria-hidden="true"></span>
					{{ t("resume.eyebrow") }}
				</p>
				<h1>{{ t("resume.title") }}</h1>
				<p class="resume-page__description">
					{{ t("resume.description") }}
				</p>
			</header>

			<section
				class="resume-page__controls"
				:aria-label="t('resume.appearance')"
			>
				<Card>
					<CardHeader>
						<CardTitle :level="2">
							{{ t("resume.appearance") }}
						</CardTitle>
						<CardDescription>
							{{ t("resume.themeHint") }}
						</CardDescription>
					</CardHeader>
					<CardContent
						class="flex flex-wrap items-center justify-between gap-4"
					>
						<ToggleGroup
							v-model="theme"
							type="single"
							variant="outline"
							:aria-label="t('resume.appearance')"
						>
							<ToggleGroupItem value="light">
								<Icon
									name="lucide:sun"
									data-icon="inline-start"
									aria-hidden="true"
								/>
								{{ t("resume.light") }}
							</ToggleGroupItem>
							<ToggleGroupItem value="dark">
								<Icon
									name="lucide:moon"
									data-icon="inline-start"
									aria-hidden="true"
								/>
								{{ t("resume.dark") }}
							</ToggleGroupItem>
						</ToggleGroup>
					</CardContent>
					<CardFooter
						class="flex flex-wrap gap-2 border-t border-border pt-4"
					>
						<Button size="sm" @click="printResume">
							<Icon
								name="lucide:printer"
								data-icon="inline-start"
								aria-hidden="true"
							/>
							{{ t("resume.printPdf") }}
						</Button>
						<Button
							size="sm"
							variant="outline"
							:disabled="isPreparingDocx"
							@click="downloadDocx"
						>
							<Icon
								name="lucide:file-down"
								data-icon="inline-start"
								aria-hidden="true"
							/>
							{{
								isPreparingDocx
									? t("resume.preparingDocx")
									: t("resume.downloadDocx")
							}}
						</Button>
						<Button
							size="sm"
							variant="outline"
							@click="downloadTxt"
						>
							<Icon
								name="lucide:file-text"
								data-icon="inline-start"
								aria-hidden="true"
							/>
							{{ t("resume.downloadTxt") }}
						</Button>
					</CardFooter>
				</Card>
				<p v-if="exportError" class="resume-page__error" role="alert">
					{{ exportError }}
				</p>
			</section>

			<section
				class="resume-page__preview"
				:aria-label="t('resume.documentLabel')"
			>
				<ResumeDocument :locale="currentLocale" :theme="theme" />
			</section>
		</div>
	</div>
</template>

<style scoped>
.resume-page {
	min-height: 100%;
	background:
		radial-gradient(
			ellipse at 82% 0%,
			color-mix(in srgb, var(--color-primary) 12%, transparent),
			transparent 34rem
		),
		var(--color-background);
}

.resume-page__inner {
	display: grid;
	gap: 2rem;
}

.resume-page__intro {
	max-width: 52rem;
}

.resume-page__eyebrow {
	display: inline-flex;
	align-items: center;
	gap: 0.6rem;
	color: var(--color-primary);
	font-size: 0.7rem;
	font-weight: 750;
	letter-spacing: 0.13em;
	line-height: 1.5;
	text-transform: uppercase;
}

.resume-page__eyebrow span {
	width: 1.6rem;
	height: 1px;
	background: currentcolor;
}

.resume-page__intro h1 {
	margin-top: 0.8rem;
	font-size: clamp(2.6rem, 7vw, 5rem);
	font-weight: 800;
	letter-spacing: -0.07em;
	line-height: 0.98;
}

.resume-page__description {
	max-width: 42rem;
	margin-top: 1rem;
	color: var(--color-muted-foreground);
	font-size: clamp(0.95rem, 1.6vw, 1.1rem);
	line-height: 1.75;
}

.resume-page__controls {
	display: grid;
	gap: 0.75rem;
}

.resume-page__error {
	border-inline-start: 3px solid var(--color-destructive);
	padding: 0.35rem 0.75rem;
	color: var(--color-destructive);
	font-size: 0.875rem;
}

.resume-page__preview {
	border-radius: 2rem;
	background:
		linear-gradient(
			135deg,
			color-mix(in srgb, var(--color-primary) 7%, transparent),
			transparent 60%
		),
		color-mix(in srgb, var(--color-muted) 24%, transparent);
	padding: clamp(0.7rem, 2.5vw, 2rem);
}

@media print {
	@page {
		size: A4;
		margin: 12mm;
	}

	:global(.site-layout) {
		display: block !important;
		min-height: 0 !important;
		background: transparent !important;
		color: inherit !important;
	}

	:global(.site-layout > header),
	:global(.site-layout > footer) {
		display: none !important;
	}

	:global(.site-layout > main) {
		display: block !important;
	}

	.resume-page {
		min-height: 0;
		background: transparent;
	}

	.resume-page__inner {
		display: block;
		max-width: none;
		margin: 0;
		padding: 0;
	}

	.resume-page__intro,
	.resume-page__controls {
		display: none !important;
	}

	.resume-page__preview {
		border-radius: 0;
		background: transparent;
		padding: 0;
	}
}
</style>
