<script setup lang="ts">
import { cn } from "cn";

const { t } = useI18n();

export interface FilterOption {
	key: string;
	labelKey: string;
	count: number;
}

const props = defineProps<{
	options: FilterOption[];
	modelValue: string;
}>();

const emit = defineEmits<{
	"update:modelValue": [value: string];
}>();
</script>

<template>
	<div
		class="sticky top-16 z-30 -mx-6 mb-8 overflow-x-auto border-b border-border/60 bg-background/90 px-6 py-3 backdrop-blur supports-backdrop-filter:bg-background/70"
		role="toolbar"
		:aria-label="t('skillsPage.filter.all')"
	>
		<div class="flex gap-2">
			<button
				v-for="opt in options"
				:key="opt.key"
				type="button"
				:aria-pressed="modelValue === opt.key"
				:class="cn(
					'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
					modelValue === opt.key
						? 'border-primary bg-primary text-primary-foreground'
						: 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
				)"
				@click="emit('update:modelValue', opt.key)"
			>
				{{ t(`skillsPage.filter.${opt.labelKey}`) }}
				<span
					:class="cn(
						'rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none',
						modelValue === opt.key
							? 'bg-primary-foreground/20 text-primary-foreground'
							: 'bg-muted text-muted-foreground'
					)"
					aria-hidden="true"
				>{{ opt.count }}</span>
			</button>
		</div>
	</div>
</template>
