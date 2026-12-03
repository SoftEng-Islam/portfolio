<script setup lang="ts">
import type { AccordionTriggerProps } from "reka-ui";
import type { HTMLAttributes } from "vue";
import { cn } from "cn";
import { AccordionHeader, AccordionTrigger, useForwardProps } from "reka-ui";

const props = defineProps<
	AccordionTriggerProps & { class?: HTMLAttributes["class"] }
>();

const delegatedProps = computed(() => {
	const { class: _, ...delegated } = props;
	return delegated;
});

const forwardedProps = useForwardProps(delegatedProps);
</script>

<template>
	<AccordionHeader class="flex">
		<AccordionTrigger
			v-slot="slotProps"
			data-slot="accordion-trigger"
			:class="
				cn(
					'flex flex-1 items-center justify-between gap-4 rounded-md py-4 text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180',
					props.class,
				)
			"
			v-bind="forwardedProps"
		>
			<slot v-bind="slotProps" />
			<Icon
				name="lucide:chevron-down"
				class="pointer-events-none size-4 shrink-0 transition-transform duration-200"
			/>
		</AccordionTrigger>
	</AccordionHeader>
</template>
