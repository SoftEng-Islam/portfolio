<script setup lang="ts">
import {
	getResumeProfile,
	getResumeProjects,
	resumeData,
	type LocalizedList,
	type LocalizedText,
	type ResumeLocale,
	type ResumeTheme,
} from "~/data/resume";

const props = defineProps<{
	locale: ResumeLocale;
	theme: ResumeTheme;
}>();

const { t } = useI18n();
const siteConfig = useSiteConfig();
const profile = computed(() => getResumeProfile(siteConfig.url));
const projects = computed(() => getResumeProjects(siteConfig.url));
const featuredLinks = computed(() =>
	profile.value.links.filter((link) => link.featured),
);

function localize(value: LocalizedText) {
	return value[props.locale];
}

function localizeList(value: LocalizedList) {
	return value[props.locale];
}
</script>

<template>
	<article
		class="resume-document"
		:data-theme="theme"
		:lang="locale"
		:dir="locale === 'ar' ? 'rtl' : 'ltr'"
	>
		<header class="resume-document__header">
			<div class="resume-document__identity">
				<img
					v-if="profile.photo"
					:src="profile.photo"
					:alt="t('resume.photoAlt')"
					width="480"
					height="480"
					class="resume-document__portrait"
				/>
				<div
					v-else
					class="resume-document__portrait resume-document__portrait--placeholder"
					aria-hidden="true"
				>
					IA
				</div>
				<div class="resume-document__name-block">
					<p class="resume-document__kicker">
						{{ t("resume.documentLabel") }}
					</p>
					<h2>{{ profile.name }}</h2>
					<p class="resume-document__headline">
						{{ localize(profile.headline) }}
					</p>
				</div>
			</div>

			<address class="resume-document__contact">
				<a :href="`mailto:${profile.email}`">
					<Icon name="lucide:mail" aria-hidden="true" />
					{{ profile.email }}
				</a>
				<a :href="`tel:${profile.phone.replaceAll(' ', '')}`">
					<Icon name="lucide:phone" aria-hidden="true" />
					{{ profile.phone }}
				</a>
				<a
					:href="profile.website"
					target="_blank"
					rel="noopener noreferrer"
				>
					<Icon name="lucide:globe-2" aria-hidden="true" />
					{{ profile.website.replace(/^https?:\/\//, "") }}
				</a>
				<span>
					<Icon name="lucide:map-pin" aria-hidden="true" />
					{{ localize(profile.location) }}
				</span>
			</address>
		</header>

		<section
			class="resume-document__summary"
			aria-labelledby="resume-summary-heading"
		>
			<h3 id="resume-summary-heading">
				{{ t("resume.sections.summary") }}
			</h3>
			<p>{{ localize(resumeData.summary) }}</p>
		</section>

		<div class="resume-document__body">
			<div class="resume-document__main">
				<section
					v-if="resumeData.experience.length"
					class="resume-document__section"
					aria-labelledby="resume-experience-heading"
				>
					<h3 id="resume-experience-heading">
						{{ t("resume.sections.experience") }}
					</h3>
					<article
						v-for="(item, index) in resumeData.experience"
						:key="`${item.role[locale]}-${index}`"
						class="resume-entry"
					>
						<div class="resume-entry__heading">
							<div>
								<h4>{{ localize(item.role) }}</h4>
								<p class="resume-entry__organization">
									{{ localize(item.organization) }}
								</p>
							</div>
							<p class="resume-entry__period">
								{{ localize(item.period) }}
							</p>
						</div>
						<p class="resume-entry__location">
							{{ localize(item.location) }}
						</p>
						<ul class="resume-entry__details">
							<li
								v-for="detail in localizeList(item.details)"
								:key="detail"
							>
								{{ detail }}
							</li>
						</ul>
					</article>
				</section>

				<section
					v-if="projects.length"
					class="resume-document__section"
					aria-labelledby="resume-projects-heading"
				>
					<h3 id="resume-projects-heading">
						{{ t("resume.sections.projects") }}
					</h3>
					<article
						v-for="project in projects"
						:key="project.name"
						class="resume-project"
					>
						<div class="resume-project__heading">
							<div>
								<h4>{{ project.name }}</h4>
								<p>{{ localize(project.role) }}</p>
							</div>
							<span>{{ localize(project.period) }}</span>
						</div>
						<p class="resume-project__description">
							{{ localize(project.description) }}
						</p>
						<div class="resume-project__footer">
							<ul class="resume-project__technologies">
								<li
									v-for="technology in project.technologies"
									:key="technology"
								>
									{{ technology }}
								</li>
							</ul>
							<a
								v-if="project.url"
								:href="project.url"
								target="_blank"
								rel="noopener noreferrer"
							>
								{{ t("resume.visitProject") }}
								<Icon
									name="lucide:arrow-up-right"
									aria-hidden="true"
								/>
							</a>
						</div>
					</article>
				</section>

				<section
					v-if="resumeData.education.length"
					class="resume-document__section"
					aria-labelledby="resume-education-heading"
				>
					<h3 id="resume-education-heading">
						{{ t("resume.sections.education") }}
					</h3>
					<article
						v-for="item in resumeData.education"
						:key="`${item.institution[locale]}-${item.qualification[locale]}`"
						class="resume-entry"
					>
						<div class="resume-entry__heading">
							<div>
								<h4>{{ localize(item.qualification) }}</h4>
								<p class="resume-entry__organization">
									{{ localize(item.institution) }}
								</p>
							</div>
							<p class="resume-entry__period">
								{{ localize(item.period) }}
							</p>
						</div>
						<p
							v-if="item.details"
							class="resume-project__description"
						>
							{{ localize(item.details) }}
						</p>
					</article>
				</section>
			</div>

			<aside class="resume-document__sidebar">
				<section
					class="resume-document__section"
					aria-labelledby="resume-skills-heading"
				>
					<h3 id="resume-skills-heading">
						{{ t("resume.sections.skills") }}
					</h3>
					<div
						v-for="group in resumeData.skillGroups"
						:key="group.label"
						class="resume-skill-group"
					>
						<h4>{{ t(`resume.skillGroups.${group.label}`) }}</h4>
						<ul>
							<li v-for="skill in group.skills" :key="skill">
								{{ skill }}
							</li>
						</ul>
					</div>
				</section>

				<section
					v-if="resumeData.languages.length"
					class="resume-document__section"
					aria-labelledby="resume-languages-heading"
				>
					<h3 id="resume-languages-heading">
						{{ t("resume.sections.languages") }}
					</h3>
					<dl class="resume-languages">
						<div
							v-for="language in resumeData.languages"
							:key="language.name[locale]"
						>
							<dt>{{ localize(language.name) }}</dt>
							<dd>{{ localize(language.proficiency) }}</dd>
						</div>
					</dl>
				</section>

				<section
					v-if="featuredLinks.length"
					class="resume-document__section"
					aria-labelledby="resume-links-heading"
				>
					<h3 id="resume-links-heading">
						{{ t("resume.sections.links") }}
					</h3>
					<ul class="resume-links">
						<li v-for="link in featuredLinks" :key="link.url">
							<a
								:href="link.url"
								target="_blank"
								rel="noopener noreferrer"
							>
								{{ link.label }}
								<Icon
									name="lucide:arrow-up-right"
									aria-hidden="true"
								/>
							</a>
						</li>
					</ul>
				</section>

				<section
					v-if="resumeData.certifications.length"
					class="resume-document__section"
					aria-labelledby="resume-certifications-heading"
				>
					<h3 id="resume-certifications-heading">
						{{ t("resume.sections.certifications") }}
					</h3>
					<ul class="resume-certifications">
						<li
							v-for="item in resumeData.certifications"
							:key="`${item.name[locale]}-${item.issuer[locale]}`"
						>
							<h4>{{ localize(item.name) }}</h4>
							<p>{{ localize(item.issuer) }} · {{ item.year }}</p>
						</li>
					</ul>
				</section>
			</aside>
		</div>
	</article>
</template>

<style scoped>
.resume-document {
	--resume-paper: #fffefa;
	--resume-ink: #1d2724;
	--resume-muted: #5a6862;
	--resume-border: #e4e6df;
	--resume-accent: #bb4f35;
	--resume-tint: #f3f1ea;

	width: 100%;
	max-width: 64rem;
	margin-inline: auto;
	border: 1px solid var(--resume-border);
	border-radius: 1.5rem;
	padding: clamp(1.35rem, 4vw, 3.25rem);
	background: var(--resume-paper);
	box-shadow: 0 1.5rem 4rem rgb(0 0 0 / 11%);
	color: var(--resume-ink);
	font-family: var(--font-sans), sans-serif;
}

.resume-document[data-theme="dark"] {
	--resume-paper: #171b20;
	--resume-ink: #f2f4f6;
	--resume-muted: #b7c0c8;
	--resume-border: #343c45;
	--resume-accent: #ff9a7c;
	--resume-tint: #222a33;
}

.resume-document__header {
	display: grid;
	align-items: center;
	gap: 1.5rem;
	grid-template-columns: minmax(0, 1fr) minmax(15rem, 0.75fr);
	border-bottom: 1px solid var(--resume-border);
	padding-bottom: 1.75rem;
}

.resume-document__identity {
	display: flex;
	min-width: 0;
	align-items: center;
	gap: 1.2rem;
}

.resume-document__portrait {
	width: clamp(5rem, 10vw, 7.25rem);
	aspect-ratio: 1;
	flex: 0 0 auto;
	border: 1px solid var(--resume-border);
	border-radius: 1.35rem;
	object-fit: cover;
}

.resume-document__portrait--placeholder {
	display: grid;
	place-items: center;
	background:
		radial-gradient(
			circle at 30% 20%,
			color-mix(in srgb, var(--resume-accent) 24%, transparent),
			transparent 60%
		),
		var(--resume-tint);
	color: var(--resume-accent);
	font-size: 2rem;
	font-weight: 800;
	letter-spacing: -0.08em;
}

.resume-document__name-block {
	min-width: 0;
}

.resume-document__kicker {
	margin-bottom: 0.45rem;
	color: var(--resume-accent);
	font-size: 0.65rem;
	font-weight: 800;
	letter-spacing: 0.14em;
	text-transform: uppercase;
}

.resume-document__name-block h2 {
	font-size: clamp(1.8rem, 4vw, 2.8rem);
	font-weight: 800;
	letter-spacing: -0.055em;
	line-height: 1.05;
}

.resume-document__headline {
	margin-top: 0.55rem;
	color: var(--resume-muted);
	font-size: clamp(0.82rem, 1.4vw, 1rem);
	font-weight: 600;
	line-height: 1.5;
}

.resume-document__contact {
	display: grid;
	gap: 0.55rem 1rem;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	color: var(--resume-muted);
	font-size: 0.72rem;
	font-style: normal;
}

.resume-document__contact a,
.resume-document__contact span {
	display: flex;
	min-width: 0;
	align-items: center;
	gap: 0.45rem;
	overflow-wrap: anywhere;
}

.resume-document__contact > :first-child {
	grid-column: 1 / -1;
}

.resume-document__contact :deep(svg) {
	width: 0.85rem;
	height: 0.85rem;
	flex: 0 0 auto;
	color: var(--resume-accent);
}

.resume-document a {
	color: inherit;
	text-decoration-color: color-mix(
		in srgb,
		var(--resume-accent) 55%,
		transparent
	);
	text-underline-offset: 0.18em;
}

.resume-document a:hover {
	color: var(--resume-accent);
}

.resume-document__summary {
	margin-top: 1.5rem;
	border-radius: 1rem;
	padding: 1.1rem 1.2rem;
	background: var(--resume-tint);
}

.resume-document__summary h3,
.resume-document__section > h3 {
	color: var(--resume-accent);
	font-size: 0.72rem;
	font-weight: 800;
	letter-spacing: 0.1em;
	text-transform: uppercase;
}

.resume-document__summary p {
	margin-top: 0.55rem;
	color: var(--resume-ink);
	font-size: 0.86rem;
	line-height: 1.75;
}

.resume-document__body {
	display: grid;
	gap: 2rem;
	grid-template-columns: minmax(0, 1.55fr) minmax(13rem, 0.8fr);
	margin-top: 1.7rem;
}

.resume-document__main,
.resume-document__sidebar {
	display: grid;
	align-content: start;
	gap: 1.55rem;
	min-width: 0;
}

.resume-document__sidebar {
	border-inline-start: 1px solid var(--resume-border);
	padding-inline-start: 1.5rem;
}

.resume-document__section > h3 {
	margin-bottom: 0.9rem;
}

.resume-entry + .resume-entry,
.resume-project + .resume-project {
	margin-top: 1.1rem;
	border-top: 1px solid var(--resume-border);
	padding-top: 1rem;
}

.resume-entry__heading,
.resume-project__heading {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 1rem;
}

.resume-entry__heading h4,
.resume-project__heading h4,
.resume-certifications h4 {
	font-size: 0.9rem;
	font-weight: 750;
	line-height: 1.45;
}

.resume-entry__organization,
.resume-project__heading p {
	margin-top: 0.15rem;
	color: var(--resume-muted);
	font-size: 0.76rem;
	line-height: 1.5;
}

.resume-entry__period,
.resume-project__heading > span {
	flex: 0 0 auto;
	border-radius: 999px;
	padding: 0.3rem 0.55rem;
	background: var(--resume-tint);
	color: var(--resume-accent);
	font-size: 0.64rem;
	font-weight: 700;
}

.resume-entry__location {
	margin-top: 0.35rem;
	color: var(--resume-muted);
	font-size: 0.69rem;
}

.resume-entry__details {
	display: grid;
	gap: 0.4rem;
	margin-top: 0.7rem;
	padding-inline-start: 1rem;
	color: var(--resume-muted);
	font-size: 0.75rem;
	line-height: 1.6;
	list-style: disc;
}

.resume-entry__details li::marker {
	color: var(--resume-accent);
}

.resume-project__description {
	margin-top: 0.5rem;
	color: var(--resume-muted);
	font-size: 0.75rem;
	line-height: 1.65;
}

.resume-project__footer {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 0.8rem;
	margin-top: 0.65rem;
}

.resume-project__technologies,
.resume-skill-group ul {
	display: flex;
	flex-wrap: wrap;
	gap: 0.35rem;
}

.resume-project__technologies li,
.resume-skill-group li {
	border: 1px solid var(--resume-border);
	border-radius: 999px;
	padding: 0.22rem 0.5rem;
	color: var(--resume-muted);
	font-size: 0.62rem;
	line-height: 1.4;
}

.resume-project__footer > a,
.resume-links a {
	display: inline-flex;
	align-items: center;
	gap: 0.25rem;
	color: var(--resume-accent);
	font-size: 0.67rem;
	font-weight: 700;
	white-space: nowrap;
}

.resume-project__footer :deep(svg),
.resume-links :deep(svg) {
	width: 0.75rem;
	height: 0.75rem;
}

.resume-skill-group + .resume-skill-group {
	margin-top: 0.9rem;
}

.resume-skill-group h4 {
	margin-bottom: 0.45rem;
	color: var(--resume-ink);
	font-size: 0.72rem;
	font-weight: 750;
}

.resume-languages,
.resume-certifications {
	display: grid;
	gap: 0.7rem;
}

.resume-languages > div {
	display: flex;
	align-items: baseline;
	justify-content: space-between;
	gap: 0.75rem;
	font-size: 0.75rem;
}

.resume-languages dt,
.resume-certifications h4 {
	color: var(--resume-ink);
	font-weight: 700;
}

.resume-languages dd,
.resume-certifications p {
	color: var(--resume-muted);
	font-size: 0.68rem;
	text-align: end;
}

.resume-links {
	display: grid;
	gap: 0.55rem;
}

.resume-certifications li {
	border-inline-start: 2px solid var(--resume-accent);
	padding-inline-start: 0.7rem;
}

@media (max-width: 760px) {
	.resume-document__header,
	.resume-document__body {
		grid-template-columns: minmax(0, 1fr);
	}

	.resume-document__header {
		align-items: start;
	}

	.resume-document__contact {
		grid-template-columns: minmax(0, 1fr);
	}

	.resume-document__sidebar {
		border-inline-start: 0;
		border-top: 1px solid var(--resume-border);
		padding-inline-start: 0;
		padding-top: 1.5rem;
	}
}

@media (max-width: 480px) {
	.resume-document__identity {
		align-items: flex-start;
		flex-direction: column;
	}

	.resume-entry__heading,
	.resume-project__heading {
		flex-direction: column;
		gap: 0.45rem;
	}

	.resume-project__footer {
		flex-direction: column;
	}
}

@media print {
	.resume-document {
		max-width: none;
		border: 0;
		border-radius: 0;
		padding: 0;
		box-shadow: none;
		print-color-adjust: exact;
		-webkit-print-color-adjust: exact;
	}

	.resume-document__section,
	.resume-entry,
	.resume-project {
		break-inside: avoid;
	}
}
</style>
