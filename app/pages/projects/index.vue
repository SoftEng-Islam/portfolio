<script setup lang="ts">
const { t, locale } = useI18n()

// One collection per language: projects_en / projects_ar.
// The `as` cast is safe because both collections share one schema.
const { data: projects } = await useAsyncData(
	() => `projects-${locale.value}`,
	() =>
		queryCollection(`projects_${locale.value}` as 'projects_en')
			.order('order', 'ASC')
			.all(),
	{ watch: [locale] },
)
</script>

<template>
	<main class="mx-auto max-w-5xl px-6 py-24">
		<h1 class="text-5xl font-bold">{{ t('nav.projects') }}</h1>

		<ul class="mt-12 grid gap-6 md:grid-cols-2">
			<li
				v-for="project in projects"
				:key="project.path"
				class="rounded-2xl border bg-card p-8"
			>
				<!-- project.path already includes /ar for Arabic, so no localePath() here -->
				<NuxtLink :to="project.path" class="text-2xl font-semibold">
					{{ project.title }}
				</NuxtLink>
				<p class="mt-3 text-muted-foreground">{{ project.description }}</p>
				<ul class="mt-5 flex flex-wrap gap-2">
					<li
						v-for="tag in project.tags"
						:key="tag"
						class="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
					>
						{{ tag }}
					</li>
				</ul>
			</li>
		</ul>
	</main>
</template>
