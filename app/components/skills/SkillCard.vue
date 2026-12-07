<script setup lang="ts">
import { cn } from "cn";
import { skillDots, skillLevelKey } from "~/composables/useSkillLevel";

const { t } = useI18n();

const props = defineProps<{
	name: string;
	icon?: string;
	level: number;
	learning?: boolean;
	note?: string;
	featured?: boolean;
}>();

const dots = computed(() => skillDots(props.level, props.learning));
const levelKey = computed(() => skillLevelKey(props.level, props.learning));
</script>

<template>
	<div
		:class="cn(
			'group flex flex-col gap-3 rounded-xl border bg-card p-4 transition-shadow hover:shadow-md',
			featured && 'border-primary/30 bg-primary/5'
		)"
	>
		<!-- Icon + name row -->
		<div class="flex items-center gap-3">
			<div
				:class="cn(
					'flex size-9 shrink-0 items-center justify-center rounded-lg',
					featured ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary'
				)"
				aria-hidden="true"
			>
				<Icon v-if="icon" :name="icon" class="size-5" />
				<span v-else class="text-xs font-bold">{{ name[0] }}</span>
			</div>
			<span
				:class="cn(
					'text-sm font-semibold leading-tight',
					featured ? 'text-foreground' : 'text-foreground'
				)"
			>
				{{ name }}
			</span>
		</div>

		<!-- Level dots + label -->
		<div class="flex items-center gap-2">
			<span class="flex gap-0.5" :aria-label="t(`skillsPage.levels.${levelKey}`)">
				<span
					v-for="d in 4"
					:key="d"
					:class="cn(
						'inline-block size-2 rounded-full transition-colors',
						d <= dots
							? (learning ? 'bg-warning' : 'bg-primary')
							: 'bg-border'
					)"
				/>
			</span>
			<span class="text-[11px] font-semibold text-muted-foreground">
				{{ t(`skillsPage.levels.${levelKey}`) }}
			</span>
		</div>

		<!-- Note -->
		<p v-if="note" class="text-xs leading-relaxed text-muted-foreground">
			{{ note }}
		</p>
	</div>
</template>
