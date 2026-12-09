<script setup lang="ts">
import type { TiltTone } from "~/lib/tilt-tone";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const tones: TiltTone[] = ["ocean", "prism", "solar", "violet"];

const { data: posts } = await useAsyncData(
	() => `blog-${locale.value}`,
	async () => {
		const all = await queryCollection("content").all();
		const localizedPosts = all.filter(
			(post) =>
				post.path?.startsWith(`/${locale.value}/blog/`) &&
				post.draft !== true,
		);
		const sourcePosts =
			localizedPosts.length || locale.value === "en"
				? localizedPosts
				: all.filter(
					(post) =>
						post.path?.startsWith("/en/blog/") &&
						post.draft !== true,
					);

		return sourcePosts
			.sort(
				(a, b) =>
					new Date(b.date ?? 0).getTime() -
					new Date(a.date ?? 0).getTime(),
			)
			.map((post) => {
				const sourceLocale = post.path?.split("/")[1] ?? locale.value;
				return {
					...post,
					slug: post.path?.split(`/${sourceLocale}/blog/`)[1] ?? "",
				};
			});
	},
	{ watch: [locale] },
);

const hasLocalizedPosts = computed(() =>
	posts.value?.some((post) =>
		post.path?.startsWith(`/${locale.value}/blog/`),
	),
);

useSeoMeta({
	title: () => t("nav.blog"),
	description: () => t("blog.description"),
	ogTitle: () => t("nav.blog"),
	ogDescription: () => t("blog.description"),
	robots: () =>
		hasLocalizedPosts.value ? "index,follow" : "noindex,follow",
});
</script>

<template>
	<main class="mx-auto max-w-5xl px-6 py-24">
		<h1 class="df-gradient-text text-5xl font-extrabold">
			{{ t("nav.blog") }}
		</h1>

		<p v-if="!posts?.length" class="mt-12 text-muted-foreground">
			{{ t("blog.empty") }}
		</p>

		<ul v-else class="mt-12 grid gap-6 md:grid-cols-2">
			<li v-for="(post, i) in posts" :key="post.path" class="h-full">
				<RevealOnScroll class="h-full">
					<TiltCard :tone="tones[i % tones.length]">
						<NuxtLink
							:to="localePath(`/blog/${post.slug}`)"
							class="df-title"
						>
							{{ post.title }}
						</NuxtLink>
						<p class="df-text">{{ post.description }}</p>
						<time
							v-if="post.date"
							:datetime="post.date"
							class="df-tag w-fit"
						>
							{{ new Date(post.date).toLocaleDateString() }}
						</time>
					</TiltCard>
				</RevealOnScroll>
			</li>
		</ul>
	</main>
</template>
