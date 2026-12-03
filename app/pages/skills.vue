<script setup lang="ts">
import type { TiltTone } from "~/lib/tilt-tone";

const { t, locale } = useI18n();

const tones: TiltTone[] = ["mint", "violet", "solar", "ocean", "prism", "void"];

const localized = (value: unknown): string => {
	if (typeof value === "string") return value;
	if (value && typeof value === "object") {
		const record = value as Record<string, string>;
		return (
			record[locale.value] ?? record.en ?? Object.values(record)[0] ?? ""
		);
	}
	return "";
};

const orderOf = (group: { order?: number; stem?: string }): number => {
	if (typeof group.order === "number") return group.order;
	const prefix = parseInt(group.stem ?? "", 10);
	return Number.isNaN(prefix) ? 999 : prefix;
};

interface SkillItem {
	name: string;
	icon?: string;
	level?: number;
	learning?: boolean;
}

interface SkillGroupRaw {
	stem?: string;
	order?: number;
	title?: unknown;
	items?: SkillItem[];
}

const { data: groups } = await useAsyncData(
	"skills-groups",
	async () => {
		const items = (await queryCollection(
			"skills",
		).all()) as unknown as SkillGroupRaw[];
		return items
			.map((group) => ({
				key: group.stem ?? String(orderOf(group)),
				order: orderOf(group),
				title: localized(group.title),
				items: group.items ?? [],
			}))
			.filter((group) => group.title)
			.sort((a, b) => a.order - b.order);
	},
	{ watch: [locale] },
);

const learningItems = computed(() =>
	(groups.value ?? []).flatMap((group) =>
		group.items
			.filter((item) => item.learning)
			.map((item) => ({ ...item, group: group.title })),
	),
);

useSeoMeta({ title: () => t("nav.skills") });
</script>

<template>
	<main class="mx-auto max-w-5xl px-6 py-24">
		<RevealOnScroll>
			<p class="df-learning-dot" aria-hidden="true"></p>
			<h1 class="df-gradient-text mt-3 text-5xl font-extrabold">
				{{ t("nav.skills") }}
			</h1>
			<p class="mt-4 max-w-2xl text-lg text-muted-foreground">
				{{ t("skills.subtitle") }}
			</p>
		</RevealOnScroll>

		<RevealOnScroll v-if="learningItems.length" class="mt-10">
			<TiltCard tone="prism">
				<div class="flex items-center gap-2">
					<span class="df-learning-dot" aria-hidden="true"></span>
					<span class="df-title">{{ t("skills.learning") }}</span>
				</div>
				<ul class="df-tags">
					<li
						v-for="item in learningItems"
						:key="item.name"
						class="df-tag"
						:title="item.group"
					>
						{{ item.name }}
					</li>
				</ul>
			</TiltCard>
		</RevealOnScroll>

		<div class="mt-12 grid gap-6 sm:grid-cols-2">
			<RevealOnScroll
				v-for="(group, i) in groups"
				:key="group.key"
				class="h-full"
			>
				<TiltCard :tone="tones[i % tones.length]">
					<h2 class="df-title">{{ group.title }}</h2>
					<ul class="df-skill-list">
						<li
							v-for="item in group.items"
							:key="item.name"
							class="df-skill"
						>
							<span class="df-skill-name">{{ item.name }}</span>
							<span
								v-if="item.level != null"
								class="df-skill-bar"
								role="img"
								:aria-label="`${item.name}: ${item.level}%`"
							>
								<span
									class="df-skill-fill"
									:style="{ width: `${item.level}%` }"
								></span>
							</span>
						</li>
					</ul>
				</TiltCard>
			</RevealOnScroll>
		</div>
	</main>
</template>
