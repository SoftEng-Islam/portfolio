<script setup lang="ts">
import { withoutTrailingSlash } from 'ufo'

const route = useRoute()
const { locale } = useI18n()

// Content paths have no trailing slash, but your site config uses trailingSlash: true
const path = computed(() => withoutTrailingSlash(route.path))

const { data: page } = await useAsyncData(
	() => `project-${locale.value}-${path.value}`,
	() =>
		queryCollection(`projects_${locale.value}` as 'projects_en')
			.path(path.value)
			.first(),
	{ watch: [path] },
)

if (!page.value) {
	throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

useSeoMeta({
	title: () => page.value?.title,
	description: () => page.value?.description,
})
</script>

<template>
	<main class="mx-auto max-w-3xl px-6 py-24">
		<h1 class="text-5xl font-bold">{{ page?.title }}</h1>
		<p class="mt-4 text-xl text-muted-foreground">{{ page?.description }}</p>
		<article class="prose mt-12 max-w-none dark:prose-invert">
			<ContentRenderer v-if="page" :value="page" />
		</article>
	</main>
</template>
