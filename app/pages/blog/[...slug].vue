<script setup lang="ts">
import { portfolioShareImage } from "~/data/profileImages";

const route = useRoute();
const { locale } = useI18n();
const siteConfig = useSiteConfig();
const fallbackImage = new URL(portfolioShareImage, siteConfig.url).href;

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
			all.find((p) => p.path === exact && p.draft !== true) ??
			all.find(
				(p) =>
					p.path?.endsWith(`/blog/${slug.value}`) &&
					p.draft !== true,
			)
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

const sourceLocale = computed(() => post.value?.path?.split("/")[1]);
const isLocaleFallback = computed(() => sourceLocale.value !== locale.value);
const socialImage = computed(() =>
	post.value?.image
		? new URL(post.value.image, siteConfig.url).href
		: fallbackImage,
);

useSeoMeta({
	title: () => post.value?.title,
	description: () => post.value?.description,
	ogImage: () => socialImage.value,
	ogImageAlt: () => post.value?.imageAlt ?? post.value?.title,
	ogType: "article",
	twitterImage: () => socialImage.value,
	twitterImageAlt: () => post.value?.imageAlt ?? post.value?.title,
	robots: () =>
		isLocaleFallback.value ? "noindex,follow" : "index,follow",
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
