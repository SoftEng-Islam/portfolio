<script setup lang="ts">
import type { SkillItem } from "./SkillsGrid.vue";

const { t } = useI18n();

const props = defineProps<{
	items: SkillItem[];
}>();

const learning = computed(() => props.items.filter((s) => s.learning));
</script>

<template>
	<div v-if="learning.length" class="mb-12 rounded-2xl border border-warning/30 bg-warning/5 p-6">
		<RevealOnScroll>
			<div class="mb-4 flex items-center gap-2">
				<span
					class="inline-block size-2 animate-pulse rounded-full bg-warning"
					aria-hidden="true"
				/>
				<h2 class="text-sm font-bold uppercase tracking-widest text-warning">
					{{ t("skillsPage.learning.heading") }}
				</h2>
			</div>
			<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
				<SkillCard
					v-for="skill in learning"
					:key="skill.name"
					v-bind="skill"
				/>
			</div>
		</RevealOnScroll>
	</div>
</template>
