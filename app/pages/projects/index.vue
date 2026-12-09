<script setup lang="ts">
type CatalogCategory = "all" | "projects" | "digital";
type CatalogView = "grid" | "list";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const selectedCategory = ref<CatalogCategory>("all");
const searchQuery = ref("");
const view = ref<CatalogView>("grid");

const { data: projects } = await useAsyncData(
	() => `projects-catalog-${locale.value}`,
	async () => {
		const all = await queryCollection("content").all();
		const localePrefix = `/${locale.value}/projects/`;
		const localizedProjects = all.filter(
			(post) =>
				post.path?.startsWith(localePrefix) && post.draft !== true,
		);
		const sourceProjects =
			localizedProjects.length || locale.value === "en"
				? localizedProjects
				: all.filter(
						(post) =>
							post.path?.startsWith("/en/projects/") &&
							post.draft !== true,
					);

		return sourceProjects
			.sort(
				(a, b) =>
					(a.order ?? 999) - (b.order ?? 999) ||
					new Date(b.date ?? 0).getTime() -
						new Date(a.date ?? 0).getTime(),
			)
			.map((post) => {
				const sourceLocale = post.path?.split("/")[1] ?? locale.value;
				return {
					...post,
					slug:
						post.path?.split(`/${sourceLocale}/projects/`)[1] ?? "",
				};
			})
			.filter((post) => post.slug.length > 0);
	},
	{ watch: [locale] },
);

const allProjects = computed(() => projects.value ?? []);
const categoryLabel = (category: string | string[] | undefined) => {
	const label = Array.isArray(category) ? category[0] : category;
	return label || t("projects.projectType");
};

const categoryOptions = computed(() => [
	{
		id: "all" as const,
		label: t("projects.all"),
		count: allProjects.value.length,
	},
	{
		id: "projects" as const,
		label: t("projects.projectsOnly"),
		count: allProjects.value.length,
	},
	{
		id: "digital" as const,
		label: t("projects.digital"),
		count: 0,
	},
]);

const filteredProjects = computed(() => {
	if (selectedCategory.value === "digital") return [];

	const query = searchQuery.value.trim().toLocaleLowerCase(locale.value);
	if (!query) return allProjects.value;

	return allProjects.value.filter((project) =>
		[
			project.title,
			project.description,
			...(Array.isArray(project.category)
				? project.category
				: [project.category ?? ""]),
			...(project.tags ?? []),
		]
			.join(" ")
			.toLocaleLowerCase(locale.value)
			.includes(query),
	);
});

useSeoMeta({
	title: () => t("nav.projects"),
	description: () => t("projects.description"),
	ogTitle: () => t("nav.projects"),
	ogDescription: () => t("projects.description"),
});
</script>

<template>
	<div class="catalog-page mx-auto max-w-[90rem] px-4 pb-20 pt-12 sm:px-6 lg:pt-16">
		<header class="catalog-heading">
			<p class="catalog-eyebrow">
				<span class="catalog-eyebrow__mark" aria-hidden="true"></span>
				{{ t("projects.inventory", { count: allProjects.length }) }}
			</p>
			<h1>{{ t("nav.projects") }}</h1>
			<p class="catalog-intro">{{ t("projects.description") }}</p>
		</header>

		<div class="catalog-layout">
			<aside class="catalog-sidebar">
				<p class="catalog-sidebar__label">{{ t("projects.browse") }}</p>
				<nav :aria-label="t('projects.browse')">
					<button
						v-for="category in categoryOptions"
						:key="category.id"
						type="button"
						class="catalog-category"
						:class="{
							'catalog-category--active':
								selectedCategory === category.id,
						}"
						:aria-pressed="selectedCategory === category.id"
						@click="selectedCategory = category.id"
					>
						<span class="catalog-category__name">
							<span
								class="catalog-category__dot"
								:class="`catalog-category__dot--${category.id}`"
								aria-hidden="true"
							></span>
							{{ category.label }}
						</span>
						<span class="catalog-category__count">{{
							category.count
						}}</span>
					</button>
				</nav>

				<div class="catalog-coming-soon">
					<Icon
						name="lucide:sparkles"
						class="size-4"
						aria-hidden="true"
					/>
					<p>{{ t("projects.comingSoon") }}</p>
				</div>
			</aside>

			<section class="catalog-content" :aria-label="t('projects.catalog')">
				<div class="catalog-toolbar">
					<div class="catalog-search">
						<Icon
							name="lucide:search"
							class="size-4 shrink-0"
							aria-hidden="true"
						/>
						<label
							for="project-catalog-search"
							class="catalog-visually-hidden"
						>
							{{ t("projects.searchLabel") }}
						</label>
						<input
							id="project-catalog-search"
							v-model="searchQuery"
							type="search"
							:placeholder="t('projects.searchPlaceholder')"
						/>
						<kbd
							v-if="!searchQuery"
							class="catalog-search__hint"
							aria-hidden="true"
							>/</kbd
						>
						<button
							v-else
							type="button"
							class="catalog-search__clear"
							:aria-label="t('projects.clearSearch')"
							@click="searchQuery = ''"
						>
							<Icon
								name="lucide:x"
								class="size-4"
								aria-hidden="true"
							/>
						</button>
					</div>

					<div
						class="catalog-view-switch"
						role="group"
						:aria-label="t('projects.viewOptions')"
					>
						<button
							type="button"
							:aria-label="t('projects.gridView')"
							:aria-pressed="view === 'grid'"
							:title="t('projects.gridView')"
							@click="view = 'grid'"
						>
							<Icon
								name="lucide:layout-grid"
								class="size-4"
								aria-hidden="true"
							/>
						</button>
						<button
							type="button"
							:aria-label="t('projects.listView')"
							:aria-pressed="view === 'list'"
							:title="t('projects.listView')"
							@click="view = 'list'"
						>
							<Icon
								name="lucide:list"
								class="size-4"
								aria-hidden="true"
							/>
						</button>
					</div>
				</div>

				<div class="catalog-results-heading">
					<h2>
						{{
							selectedCategory === "digital"
								? t("projects.digital")
								: t("projects.projectsOnly")
						}}
					</h2>
					<p aria-live="polite">
						{{
							t("projects.resultCount", {
								count: filteredProjects.length,
							})
						}}
					</p>
				</div>

				<p
					v-if="!filteredProjects.length"
					class="catalog-empty"
					aria-live="polite"
				>
					{{
						selectedCategory === "digital"
							? t("projects.noDigitalProducts")
							: t("projects.noSearchResults")
					}}
				</p>

				<div
					v-else
					class="catalog-grid"
					:class="{ 'catalog-grid--list': view === 'list' }"
				>
					<article
						v-for="(project, index) in filteredProjects"
						:key="project.path"
						class="catalog-card"
					>
						<div class="catalog-cover" aria-hidden="true">
							<div class="catalog-cover__topline">
								<span class="catalog-cover__type">{{
									categoryLabel(project.category)
								}}</span>
								<span
									v-if="project.scope"
									class="catalog-cover__scope"
								>
									{{
										project.scope === "small"
											? t("projects.scopeSmall")
											: t("projects.scopeMedium")
									}}
								</span>
								<span class="catalog-cover__number">{{
									String(index + 1).padStart(2, "0")
								}}</span>
							</div>
							<div class="catalog-preview">
								<div class="catalog-preview__bar">
									<span class="catalog-preview__dots">
										<i></i><i></i><i></i>
									</span>
									<span>{{ project.title }}</span>
									<Icon
										name="lucide:arrow-up-right"
										class="size-3.5"
									/>
								</div>
								<div class="catalog-preview__body">
									<div class="catalog-preview__rail">
										<i></i><i></i><i></i><i></i>
									</div>
									<div class="catalog-preview__main">
										<span
											class="catalog-preview__headline"
										></span>
										<span
											class="catalog-preview__line catalog-preview__line--short"
										></span>
										<div class="catalog-preview__tiles">
											<i></i><i></i><i></i>
										</div>
									</div>
								</div>
							</div>
							<div class="catalog-cover__bottomline">
								<span>{{
									(project.tags ?? []).slice(0, 2).join(" · ")
								}}</span>
								<span>{{ project.date }}</span>
							</div>
						</div>

						<div class="catalog-card__body">
							<div class="catalog-card__meta">
								<span class="catalog-card__kind">{{
									categoryLabel(project.category)
								}}</span>
								<span
									v-if="
										project.status === 'in-progress' ||
										project.status === 'concept'
									"
									class="catalog-card__status"
								>
									<span aria-hidden="true"></span>
									{{
										project.status === "concept"
											? t("projects.statusConcept")
											: t("projects.statusInProgress")
									}}
								</span>
							</div>

							<h3>
								<NuxtLink
									:to="
										localePath(
											`/projects/${project.slug}`,
										)
									"
								>
									{{ project.title }}
									<Icon
										name="lucide:arrow-up-right"
										class="size-4"
										aria-hidden="true"
									/>
								</NuxtLink>
							</h3>
							<p class="catalog-card__description">
								{{ project.description }}
							</p>

							<ul
								v-if="project.tags?.length"
								class="catalog-tags"
								:aria-label="t('projects.technologies')"
							>
								<li v-for="tag in project.tags" :key="tag">
									{{ tag }}
								</li>
							</ul>

							<div class="catalog-card__footer">
								<NuxtLink
									:to="
										localePath(
											`/projects/${project.slug}`,
										)
									"
									class="catalog-card__details"
								>
									{{ t("projects.viewProject") }}
									<Icon
										name="lucide:arrow-up-right"
										class="size-4"
										aria-hidden="true"
									/>
								</NuxtLink>
								<a
									v-if="project.live"
									:href="project.live"
									target="_blank"
									rel="noopener noreferrer"
									class="catalog-card__external"
								>
									{{ t("projects.visitSite") }}
									<Icon
										name="lucide:external-link"
										class="size-3.5"
										aria-hidden="true"
									/>
								</a>
							</div>
						</div>
					</article>
				</div>
			</section>
		</div>
	</div>
</template>

<style scoped>
.catalog-page {
	--catalog-line: color-mix(in oklch, var(--border) 72%, transparent);
}

.catalog-heading {
	max-width: 46rem;
	margin-block-end: 2.75rem;
}

.catalog-eyebrow,
.catalog-sidebar__label,
.catalog-results-heading > p,
.catalog-cover__type,
.catalog-cover__number,
.catalog-cover__bottomline,
.catalog-card__kind {
	font-family: var(--font-mono);
	font-size: 0.68rem;
	letter-spacing: 0.04em;
}

.catalog-eyebrow {
	display: flex;
	align-items: center;
	gap: 0.55rem;
	margin-block-end: 1rem;
	color: var(--muted-foreground);
	text-transform: uppercase;
}

.catalog-eyebrow__mark {
	width: 1.15rem;
	height: 1px;
	background: var(--primary);
}

.catalog-heading h1 {
	margin: 0;
	font-family: var(--font-heading);
	font-size: clamp(2.75rem, 7vw, 4.5rem);
	font-weight: 650;
	letter-spacing: -0.07em;
	line-height: 0.98;
}

.catalog-intro {
	max-width: 43rem;
	margin-block-start: 1rem;
	color: var(--muted-foreground);
	font-size: 1rem;
	line-height: 1.7;
}

.catalog-layout {
	display: grid;
	grid-template-columns: minmax(12rem, 15rem) minmax(0, 1fr);
	align-items: start;
	gap: clamp(1.5rem, 4vw, 3rem);
}

.catalog-sidebar {
	position: sticky;
	top: 6rem;
}

.catalog-sidebar__label {
	margin: 0 0 0.75rem;
	color: var(--muted-foreground);
	text-transform: uppercase;
}

.catalog-sidebar nav {
	display: grid;
	gap: 0.2rem;
}

.catalog-category {
	display: flex;
	width: 100%;
	align-items: center;
	justify-content: space-between;
	gap: 0.75rem;
	border: 1px solid transparent;
	border-radius: 0.7rem;
	padding: 0.65rem 0.7rem;
	background: transparent;
	color: var(--muted-foreground);
	text-align: start;
	transition:
		background-color 160ms ease,
		border-color 160ms ease,
		color 160ms ease;
}

.catalog-category:hover,
.catalog-category--active {
	border-color: var(--catalog-line);
	background: color-mix(in oklch, var(--card) 80%, transparent);
	color: var(--foreground);
}

.catalog-category--active {
	box-shadow: 0 1px 2px rgb(0 0 0 / 0.1);
}

.catalog-category__name {
	display: inline-flex;
	align-items: center;
	gap: 0.6rem;
	font-size: 0.82rem;
}

.catalog-category__dot {
	width: 0.5rem;
	height: 0.5rem;
	border-radius: 0.15rem;
	background: var(--muted-foreground);
}

.catalog-category__dot--all {
	background: var(--primary);
}

.catalog-category__dot--projects {
	background: var(--chart-3);
}

.catalog-category__dot--digital {
	background: var(--chart-4);
}

.catalog-category__count {
	color: var(--muted-foreground);
	font-family: var(--font-mono);
	font-size: 0.65rem;
}

.catalog-coming-soon {
	display: flex;
	align-items: flex-start;
	gap: 0.6rem;
	margin-block-start: 1.5rem;
	border-block-start: 1px solid var(--catalog-line);
	padding-block-start: 1rem;
	color: var(--muted-foreground);
}

.catalog-coming-soon :deep(svg) {
	flex: 0 0 auto;
	color: var(--primary);
}

.catalog-coming-soon p {
	margin: 0;
	font-size: 0.78rem;
	line-height: 1.55;
}

.catalog-toolbar {
	display: flex;
	align-items: center;
	gap: 0.65rem;
}

.catalog-search {
	display: flex;
	min-width: 0;
	height: 2.8rem;
	flex: 1;
	align-items: center;
	gap: 0.65rem;
	border: 1px solid var(--catalog-line);
	border-radius: 0.8rem;
	padding-inline: 0.85rem;
	background: color-mix(in oklch, var(--card) 84%, transparent);
	color: var(--muted-foreground);
	transition:
		border-color 160ms ease,
		box-shadow 160ms ease;
}

.catalog-search:focus-within {
	border-color: var(--ring);
	box-shadow: 0 0 0 3px color-mix(in oklch, var(--ring) 18%, transparent);
}

.catalog-search input {
	width: 100%;
	min-width: 0;
	border: 0;
	outline: 0;
	background: transparent;
	color: var(--foreground);
	font-size: 0.8rem;
}

.catalog-visually-hidden {
	position: absolute;
	width: 1px;
	height: 1px;
	overflow: hidden;
	clip: rect(0, 0, 0, 0);
	white-space: nowrap;
	clip-path: inset(50%);
}

.catalog-search input::placeholder {
	color: var(--muted-foreground);
	opacity: 0.8;
}

.catalog-search input::-webkit-search-cancel-button {
	display: none;
}

.catalog-search__hint {
	display: grid;
	width: 1.35rem;
	height: 1.35rem;
	flex: 0 0 auto;
	place-items: center;
	border: 1px solid var(--catalog-line);
	border-radius: 0.35rem;
	color: var(--muted-foreground);
	font-family: var(--font-mono);
	font-size: 0.68rem;
}

.catalog-search__clear {
	display: grid;
	flex: 0 0 auto;
	place-items: center;
	border: 0;
	padding: 0.2rem;
	background: transparent;
	color: var(--muted-foreground);
}

.catalog-view-switch {
	display: flex;
	flex: 0 0 auto;
	gap: 0.2rem;
	border: 1px solid var(--catalog-line);
	border-radius: 0.8rem;
	padding: 0.25rem;
	background: color-mix(in oklch, var(--card) 84%, transparent);
}

.catalog-view-switch button {
	display: grid;
	width: 2.15rem;
	height: 2.15rem;
	place-items: center;
	border: 0;
	border-radius: 0.55rem;
	background: transparent;
	color: var(--muted-foreground);
	transition:
		background-color 160ms ease,
		color 160ms ease;
}

.catalog-view-switch button[aria-pressed="true"] {
	background: var(--accent);
	color: var(--foreground);
}

.catalog-category:focus-visible,
.catalog-search__clear:focus-visible,
.catalog-view-switch button:focus-visible,
.catalog-card a:focus-visible {
	outline: 2px solid var(--ring);
	outline-offset: 3px;
}

.catalog-results-heading {
	display: flex;
	align-items: baseline;
	justify-content: space-between;
	gap: 1rem;
	margin-block: 1.65rem 0.85rem;
}

.catalog-results-heading h2 {
	margin: 0;
	font-family: var(--font-mono);
	font-size: 0.74rem;
	font-weight: 500;
	color: var(--muted-foreground);
}

.catalog-results-heading > p {
	margin: 0;
	color: var(--muted-foreground);
}

.catalog-grid {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 0.8rem;
}

.catalog-card {
	--catalog-accent: var(--chart-3);
	display: flex;
	min-width: 0;
	flex-direction: column;
	overflow: hidden;
	border: 1px solid var(--catalog-line);
	border-radius: 1rem;
	background: var(--card);
	color: var(--card-foreground);
	transition:
		border-color 180ms ease,
		transform 180ms ease,
		box-shadow 180ms ease;
}

.catalog-card:nth-child(5n + 2) {
	--catalog-accent: var(--chart-4);
}

.catalog-card:nth-child(5n + 3) {
	--catalog-accent: var(--chart-5);
}

.catalog-card:nth-child(5n + 4) {
	--catalog-accent: var(--chart-2);
}

.catalog-card:nth-child(5n + 5) {
	--catalog-accent: var(--chart-1);
}

.catalog-card:hover {
	transform: translateY(-3px);
	border-color: color-mix(in oklch, var(--catalog-accent) 48%, var(--border));
	box-shadow: 0 14px 35px rgb(0 0 0 / 0.12);
}

.catalog-cover {
	position: relative;
	display: flex;
	min-height: 12.5rem;
	flex-direction: column;
	justify-content: space-between;
	overflow: hidden;
	padding: 0.9rem;
	background:
		radial-gradient(
			ellipse at 82% 18%,
			color-mix(in oklch, var(--catalog-accent) 24%, transparent),
			transparent 42%
		),
		color-mix(in oklch, var(--card) 78%, var(--background));
}

.catalog-cover::before,
.catalog-cover::after {
	position: absolute;
	border: 1px solid color-mix(in oklch, var(--catalog-accent) 22%, transparent);
	border-radius: 50%;
	content: "";
	pointer-events: none;
}

.catalog-cover::before {
	width: 12rem;
	aspect-ratio: 1;
	inset-block-start: -6.5rem;
	inset-inline-end: -4rem;
}

.catalog-cover::after {
	width: 8rem;
	aspect-ratio: 1;
	inset-block-start: -4rem;
	inset-inline-end: -2rem;
}

.catalog-cover__topline,
.catalog-cover__bottomline {
	position: relative;
	z-index: 1;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 0.5rem;
	color: var(--muted-foreground);
}

.catalog-cover__type {
	border: 1px solid color-mix(in oklch, var(--catalog-accent) 34%, transparent);
	border-radius: 999px;
	padding: 0.2rem 0.45rem;
	background: color-mix(in oklch, var(--catalog-accent) 13%, var(--card));
	color: var(--catalog-accent);
	text-transform: uppercase;
}

.catalog-cover__scope {
	border: 1px solid var(--catalog-line);
	border-radius: 999px;
	padding: 0.2rem 0.45rem;
	background: color-mix(in oklch, var(--card) 78%, transparent);
	color: var(--muted-foreground);
	font-family: var(--font-mono);
	font-size: 0.62rem;
}

.catalog-cover__number {
	color: var(--muted-foreground);
}

.catalog-cover__bottomline {
	font-size: 0.6rem;
}

.catalog-preview {
	position: relative;
	z-index: 1;
	width: min(76%, 18rem);
	margin-inline: auto;
	overflow: hidden;
	border: 1px solid color-mix(in oklch, var(--catalog-accent) 40%, var(--border));
	border-radius: 0.65rem;
	background: color-mix(in oklch, var(--background) 94%, var(--catalog-accent));
	box-shadow: 0 12px 30px rgb(0 0 0 / 0.2);
	transform: rotate(-2deg);
	transition: transform 200ms ease;
}

.catalog-card:hover .catalog-preview {
	transform: rotate(0) scale(1.025);
}

.catalog-preview__bar {
	display: flex;
	height: 1.55rem;
	align-items: center;
	gap: 0.4rem;
	border-block-end: 1px solid var(--catalog-line);
	padding-inline: 0.5rem;
	color: var(--muted-foreground);
	font-family: var(--font-mono);
	font-size: 0.48rem;
}

.catalog-preview__bar > span:nth-child(2) {
	min-width: 0;
	flex: 1;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.catalog-preview__dots {
	display: flex;
	gap: 0.16rem;
}

.catalog-preview__dots i {
	width: 0.28rem;
	height: 0.28rem;
	border-radius: 50%;
	background: var(--catalog-accent);
	opacity: 0.7;
}

.catalog-preview__body {
	display: grid;
	min-height: 5.4rem;
	grid-template-columns: 1.5rem 1fr;
	gap: 0.55rem;
	padding: 0.55rem;
}

.catalog-preview__rail {
	display: flex;
	flex-direction: column;
	gap: 0.38rem;
	border-inline-end: 1px solid var(--catalog-line);
	padding-inline-end: 0.4rem;
}

.catalog-preview__rail i {
	height: 0.23rem;
	border-radius: 999px;
	background: color-mix(in oklch, var(--catalog-accent) 48%, var(--muted));
}

.catalog-preview__rail i:nth-child(2n) {
	width: 72%;
}

.catalog-preview__main {
	display: flex;
	flex-direction: column;
	gap: 0.38rem;
}

.catalog-preview__headline,
.catalog-preview__line {
	display: block;
	height: 0.28rem;
	border-radius: 999px;
	background: color-mix(in oklch, var(--foreground) 34%, var(--muted));
}

.catalog-preview__headline {
	width: 58%;
	background: var(--catalog-accent);
	opacity: 0.8;
}

.catalog-preview__line--short {
	width: 36%;
	opacity: 0.5;
}

.catalog-preview__tiles {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 0.3rem;
	margin-block-start: 0.1rem;
}

.catalog-preview__tiles i {
	height: 1.35rem;
	border: 1px solid color-mix(in oklch, var(--catalog-accent) 34%, var(--border));
	border-radius: 0.25rem;
	background: color-mix(in oklch, var(--catalog-accent) 12%, var(--card));
}

.catalog-card__body {
	display: flex;
	flex: 1;
	flex-direction: column;
	gap: 0.7rem;
	padding: 1rem;
}

.catalog-card__meta {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 0.5rem;
}

.catalog-card__kind {
	color: var(--muted-foreground);
	text-transform: uppercase;
}

.catalog-card__status {
	display: inline-flex;
	align-items: center;
	gap: 0.35rem;
	color: var(--muted-foreground);
	font-size: 0.65rem;
}

.catalog-card__status > span {
	width: 0.38rem;
	height: 0.38rem;
	border-radius: 50%;
	background: var(--catalog-accent);
	box-shadow: 0 0 0 3px color-mix(in oklch, var(--catalog-accent) 16%, transparent);
}

.catalog-card h3 {
	margin: 0;
	font-family: var(--font-heading);
	font-size: 1.12rem;
	font-weight: 600;
	letter-spacing: -0.035em;
	line-height: 1.25;
}

.catalog-card h3 a {
	display: inline-flex;
	align-items: flex-start;
	gap: 0.25rem;
	color: var(--foreground);
	text-decoration: none;
}

.catalog-card h3 a:hover {
	color: var(--catalog-accent);
}

.catalog-card__description {
	margin: 0;
	color: var(--muted-foreground);
	font-size: 0.8rem;
	line-height: 1.6;
}

.catalog-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 0.35rem;
	margin: 0;
	padding: 0;
	list-style: none;
}

.catalog-tags li {
	border: 1px solid var(--catalog-line);
	border-radius: 999px;
	padding: 0.25rem 0.5rem;
	color: var(--muted-foreground);
	font-family: var(--font-mono);
	font-size: 0.58rem;
}

.catalog-card__footer {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 0.75rem;
	margin-block-start: auto;
	border-block-start: 1px solid var(--catalog-line);
	padding-block-start: 0.75rem;
}

.catalog-card__details,
.catalog-card__external {
	display: inline-flex;
	align-items: center;
	gap: 0.35rem;
	font-size: 0.72rem;
	font-weight: 600;
	text-decoration: none;
}

.catalog-card__details {
	color: var(--catalog-accent);
}

.catalog-card__external {
	color: var(--muted-foreground);
}

.catalog-empty {
	display: grid;
	min-height: 12rem;
	place-items: center;
	border: 1px dashed var(--catalog-line);
	border-radius: 1rem;
	padding: 1.5rem;
	color: var(--muted-foreground);
	font-size: 0.9rem;
	text-align: center;
}

.catalog-grid--list {
	grid-template-columns: minmax(0, 1fr);
}

.catalog-grid--list .catalog-card {
	display: grid;
	grid-template-columns: minmax(14rem, 0.8fr) minmax(0, 1fr);
}

.catalog-grid--list .catalog-cover {
	min-height: 100%;
}

@media (max-width: 1024px) {
	.catalog-grid {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
}

@media (max-width: 760px) {
	.catalog-layout {
		grid-template-columns: minmax(0, 1fr);
	}

	.catalog-sidebar {
		position: static;
	}

	.catalog-sidebar nav {
		display: flex;
		overflow-x: auto;
		padding-block-end: 0.2rem;
	}

	.catalog-category {
		width: auto;
		flex: 0 0 auto;
	}

	.catalog-coming-soon {
		margin-block-start: 0.7rem;
		padding-block-start: 0.7rem;
	}
}

@media (max-width: 620px) {
	.catalog-grid {
		grid-template-columns: minmax(0, 1fr);
	}

	.catalog-grid--list .catalog-card {
		grid-template-columns: minmax(0, 1fr);
	}

	.catalog-grid--list .catalog-cover {
		min-height: 12.5rem;
	}

	.catalog-heading {
		margin-block-end: 2rem;
	}

	.catalog-toolbar {
		align-items: stretch;
	}
}

@media (prefers-reduced-motion: reduce) {
	.catalog-card,
	.catalog-preview,
	.catalog-category,
	.catalog-search,
	.catalog-view-switch button {
		transition: none;
	}
}
</style>
