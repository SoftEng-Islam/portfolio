<script setup lang="ts">
import type { TiltTone } from "~/lib/tilt-tone";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const tones: TiltTone[] = ["mint", "violet", "solar", "ocean", "prism", "void"];

const { data: projects } = await useAsyncData(
	() => `projects-${locale.value}`,
	async () => {
		const all = await queryCollection("content").all();
		return all
			.filter(
				(post) =>
					post.path?.includes(`/${locale.value}/projects/`) &&
					post.draft !== true,
			)
			.sort(
				(a, b) =>
					(a.order ?? 999) - (b.order ?? 999) ||
					new Date(a.date ?? 0).getTime() -
						new Date(b.date ?? 0).getTime(),
			)
			.map((post) => ({
				...post,
				slug: post.path?.split(`/${locale.value}/projects/`)[1] ?? "",
			}));
	},
	{ watch: [locale] },
);

useSeoMeta({ title: () => t("nav.projects") });
</script>

<template>
	<main class="mx-auto max-w-5xl px-6 py-24">
		<h1 class="df-gradient-text text-5xl font-extrabold">
			{{ t("nav.projects") }}
		</h1>

		<ul class="mt-12 grid gap-6 md:grid-cols-2">
			<li
				v-for="(project, i) in projects"
				:key="project.path"
				class="h-full"
			>
				<RevealOnScroll class="h-full">
					<TiltCard :tone="tones[i % tones.length]">
						<NuxtLink
							:to="localePath(`/projects/${project.slug}`)"
							class="df-title text-2xl"
						>
							{{ project.title }}
						</NuxtLink>
						<p class="df-text">{{ project.description }}</p>
						<ul class="df-tags">
							<li
								v-for="tag in project.tags"
								:key="tag"
								class="df-tag"
							>
								{{ tag }}
							</li>
						</ul>
					</TiltCard>
				</RevealOnScroll>
			</li>
		</ul>
	</main>
</template>
