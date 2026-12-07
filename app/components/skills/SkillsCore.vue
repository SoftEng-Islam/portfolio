<script setup lang="ts">
import type { SkillItem } from "./SkillsGrid.vue";

const { t } = useI18n();

const props = defineProps<{
	items: SkillItem[];
}>();

const coreSkills: { name: string; category: string }[] = [
	{ name: "Vue 3",        category: "frontend" },
	{ name: "Nuxt",         category: "frontend" },
	{ name: "TypeScript",   category: "frontend" },
	{ name: "Tailwind CSS", category: "frontend" },
	{ name: "NixOS",        category: "tools"    },
	{ name: "Node.js",      category: "backend"  },
];

const core = computed(() =>
	coreSkills
		.map((cs) =>
			props.items.find(
				(s) => s.name === cs.name && s.category === cs.category,
			),
		)
		.filter(Boolean) as SkillItem[],
);
</script>

<template>
	<div v-if="core.length" class="mb-12">
		<RevealOnScroll>
			<h2 class="mb-5 text-lg font-bold tracking-tight text-foreground">
				{{ t("skillsPage.core.heading") }}
			</h2>
			<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				<SkillCard
					v-for="skill in core"
					:key="skill.name"
					v-bind="skill"
					:featured="true"
				/>
			</div>
		</RevealOnScroll>
	</div>
</template>
