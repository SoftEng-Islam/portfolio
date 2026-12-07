<script setup lang="ts">
import ProjectDesignPreview from "~/components/projects/ProjectDesignPreview.vue";

const route = useRoute();
const { locale } = useI18n();

const slug = computed(() => {
	const param = route.params.slug;
	return Array.isArray(param) ? param.join("/") : (param ?? "");
});

const { data: project } = await useAsyncData(
	() => `project-${locale.value}-${slug.value}`,
	async () => {
		const all = await queryCollection("content").all();
		const exact = `/${locale.value}/projects/${slug.value}`;
		return (
			all.find((p) => p.path === exact) ??
			all.find((p) => p.path === `/en/projects/${slug.value}`) ??
			all.find((p) => p.path?.endsWith(`/projects/${slug.value}`))
		);
	},
	{ watch: [slug, locale] },
);

if (!project.value) {
	throw createError({
		statusCode: 404,
		statusMessage: "Project not found",
		fatal: true,
	});
}

useSeoMeta({
	title: () => project.value?.title,
	description: () => project.value?.description,
});
</script>

<template>
	<main class="mx-auto max-w-3xl px-6 py-24">
		<RevealOnScroll>
			<h1 class="df-gradient-text text-5xl font-extrabold">
				{{ project?.title }}
			</h1>
			<p class="mt-4 text-xl text-muted-foreground">
				{{ project?.description }}
			</p>
			<ProjectDesignPreview :slug="slug" />
			<article class="prose mt-12 max-w-none dark:prose-invert">
				<ContentRenderer v-if="project" :value="project" />
			</article>
		</RevealOnScroll>
	</main>
</template>
