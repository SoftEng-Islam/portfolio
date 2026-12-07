<script setup lang="ts">
import { useAutoAnimate } from "@formkit/auto-animate/vue";

const { t, locale } = useI18n();

export interface SkillItem {
	name: string;
	icon?: string;
	level: number;
	learning?: boolean;
	note?: string;
	featured?: boolean;
	category: string; // filter key
}

const props = defineProps<{
	items: SkillItem[];
	activeFilter: string;
}>();

const filtered = computed(() =>
	props.activeFilter === "all"
		? props.items
		: props.items.filter((s) => s.category === props.activeFilter),
);

// @formkit/auto-animate — respects prefers-reduced-motion automatically
const [gridRef] = useAutoAnimate();
</script>

<template>
	<div>
		<!-- Group label row when "all" is active -->
		<template v-if="activeFilter === 'all'">
			<div
				v-for="group in Object.entries(
					filtered.reduce<Record<string, SkillItem[]>>((acc, s) => {
						(acc[s.category] ??= []).push(s);
						return acc;
					}, {})
				)"
				:key="group[0]"
				class="mb-10"
			>
				<h2 class="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
					{{ t(`skillsPage.filter.${group[0]}`) }}
				</h2>
				<div
					class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
				>
					<SkillCard
						v-for="skill in group[1]"
						:key="skill.name"
						v-bind="skill"
					/>
				</div>
			</div>
		</template>

		<!-- Single-category view — animated grid -->
		<template v-else>
			<div
				ref="gridRef"
				class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
			>
				<SkillCard
					v-for="skill in filtered"
					:key="skill.name"
					v-bind="skill"
				/>
			</div>
		</template>
	</div>
</template>
