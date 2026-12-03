<script setup lang="ts">
import type { TiltTone } from "~/lib/tilt-tone";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const tones: TiltTone[] = ["mint", "violet", "ocean"];

const { data: projects } = await useAsyncData(
	() => `home-projects-${locale.value}`,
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
					(b.order ?? 999) - (a.order ?? 999) ||
					new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime(),
			)
			.slice(0, 3)
			.map((post) => ({
				...post,
				slug: post.path?.split(`/${locale.value}/projects/`)[1] ?? "",
			}));
	},
	{ watch: [locale] },
);
</script>

<template>
	<section class="border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<div class="flex items-end justify-between gap-4">
				<div>
					<h2 class="text-2xl font-bold tracking-tight">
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
					<Icon name="lucide:arrow-right" class="size-4 rtl:rotate-180" />
				</NuxtLink>
			</div>

			<p v-if="!projects?.length" class="mt-8 text-muted-foreground">
				{{ t("blog.empty") }}
			</p>

			<div v-else class="mt-8 grid gap-6 md:grid-cols-3">
				<RevealOnScroll
					v-for="(project, i) in projects"
					:key="project.path"
					class="h-full"
				>
					<TiltCard :tone="tones[i % tones.length]">
						<NuxtLink
							:to="localePath(`/projects/${project.slug}`)"
							class="df-title"
						>
							{{ project.title }}
						</NuxtLink>
						<p class="df-text">{{ project.description }}</p>
						<ul v-if="project.tags?.length" class="df-tags">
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
			</div>
		</div>
	</section>
</template>
