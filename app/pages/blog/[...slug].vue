<script setup lang="ts">
const route = useRoute();
const { locale } = useI18n();

const slug = computed(() => {
	const param = route.params.slug;
	return Array.isArray(param) ? param.join("/") : (param ?? "");
});

const { data: post } = await useAsyncData(
	() => `blog-post-${locale.value}-${slug.value}`,
	async () => {
		const all = await queryCollection("content").all();
		const exact = `/${locale.value}/blog/${slug.value}`;
		return (
			all.find((p) => p.path === exact) ??
			all.find((p) => p.path?.endsWith(`/blog/${slug.value}`))
		);
	},
	{ watch: [slug, locale] },
);

if (!post.value) {
	throw createError({
		statusCode: 404,
		statusMessage: "Post not found",
		fatal: true,
	});
}

useSeoMeta({
	title: () => post.value?.title,
	description: () => post.value?.description,
});
</script>

<template>
	<main class="mx-auto max-w-3xl px-6 py-24">
		<RevealOnScroll>
		<h1 class="df-gradient-text text-5xl font-extrabold">{{ post?.title }}</h1>
		<p class="mt-4 text-xl text-muted-foreground">{{ post?.description }}</p>
		<article class="prose mt-12 max-w-none dark:prose-invert">
			<ContentRenderer v-if="post" :value="post" />
		</article>
		</RevealOnScroll>
	</main>
</template>
