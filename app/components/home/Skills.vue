<script setup lang="ts">
import type { TiltTone } from "~/lib/tilt-tone";

const { t, locale } = useI18n();

const tones: TiltTone[] = ["mint", "violet"];

const { data: groups } = await useAsyncData(
	"home-skills",
	async () => {
		const items = await queryCollection("skills").all();
		return items
			.map((group) => ({
				key: (group as { stem?: string }).stem ?? group.path,
				title:
					typeof group.title === "string"
						? group.title
						: ((group.title as Record<string, string>)?.[
								locale.value
							] ??
							(group.title as Record<string, string>)?.en ??
							""),
				items: group.items ?? [],
			}))
			.filter((group) => group.title)
			.sort((a, b) => (a.key ?? "").localeCompare(b.key ?? ""));
	},
	{ watch: [locale] },
);
</script>

<template>
	<section class="border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<h2 class="text-2xl font-bold tracking-tight">
				{{ t("home.skills.title") }}
			</h2>
			<p class="mt-2 text-muted-foreground">
				{{ t("home.skills.subtitle") }}
			</p>
			<div class="mt-8 grid gap-6 sm:grid-cols-2">
				<RevealOnScroll
					v-for="(group, i) in groups"
					:key="group.key"
					class="h-full"
				>
					<TiltCard :tone="tones[i % tones.length]">
						<h3 class="df-title">{{ group.title }}</h3>
						<ul class="df-tags">
							<li
								v-for="item in group.items"
								:key="item.name"
								class="df-tag"
							>
								{{ item.name }}
							</li>
						</ul>
					</TiltCard>
				</RevealOnScroll>
			</div>
		</div>
	</section>
</template>
