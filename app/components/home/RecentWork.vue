<script setup lang="ts">
const { t, locale } = useI18n();
const localePath = useLocalePath();

const { data: projects } = await useAsyncData(
	() => `home-projects-${locale.value}`,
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
					Number(b.featured ?? false) - Number(a.featured ?? false) ||
					(a.order ?? 999) - (b.order ?? 999) ||
					new Date(b.date ?? 0).getTime() -
						new Date(a.date ?? 0).getTime(),
			)
			.slice(0, 3)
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
</script>

<template>
	<section class="home-recent-section border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<div
				class="home-recent-heading flex items-end justify-between gap-4"
			>
				<div>
					<p class="home-recent-heading__eyebrow">09 / 10</p>
					<h2>
						{{ t("home.recent.title") }}
					</h2>
					<p class="mt-2 text-muted-foreground">
						{{ t("home.recent.subtitle") }}
					</p>
				</div>
				<NuxtLink
					:to="localePath('/projects')"
					class="hidden shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline sm:inline-flex"
				>
					{{ t("home.recent.viewAll") }}
					<Icon
						name="lucide:arrow-right"
						class="size-4 rtl:rotate-180"
					/>
				</NuxtLink>
			</div>

			<p v-if="!projects?.length" class="mt-8 text-muted-foreground">
				{{ t("blog.empty") }}
			</p>

			<div v-else class="home-recent-grid">
				<RevealOnScroll
					v-for="(project, i) in projects"
					:key="project.path"
					class="home-project-reveal"
					:style="{ '--project-order': i }"
				>
					<article
						class="home-project-card"
						:class="`home-project-card--${i % 3}`"
					>
						<div
							class="home-project-card__cover"
							aria-hidden="true"
						>
							<span class="home-project-card__cover-index">
								PROJECT / {{ String(i + 1).padStart(2, "0") }}
							</span>
							<span class="home-project-card__monogram">
								{{ project.title.slice(0, 1) }}
							</span>
							<span class="home-project-card__cover-line"></span>
						</div>
						<div class="home-project-card__body">
							<NuxtLink
								:to="localePath(`/projects/${project.slug}`)"
								class="home-project-card__title"
							>
								{{ project.title }}
								<Icon
									name="lucide:arrow-up-right"
									class="size-4"
									aria-hidden="true"
								/>
							</NuxtLink>
							<span
								v-if="project.status === 'concept'"
								class="home-project-card__status"
							>
								{{ t("projects.statusConcept") }}
								<span v-if="project.scope">
									·
									{{
										project.scope === "small"
											? t("projects.scopeSmall")
											: t("projects.scopeMedium")
									}}
								</span>
							</span>
							<p class="home-project-card__description">
								{{ project.description }}
							</p>
							<ul
								v-if="project.tags?.length"
								class="home-project-card__tags"
							>
								<li v-for="tag in project.tags" :key="tag">
									{{ tag }}
								</li>
							</ul>
						</div>
					</article>
				</RevealOnScroll>
			</div>
		</div>
	</section>
</template>
