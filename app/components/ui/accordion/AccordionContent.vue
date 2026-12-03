<script setup lang="ts">
import type { AccordionContentProps } from "reka-ui";
import type { HTMLAttributes } from "vue";
import { cn } from "cn";
import { AccordionContent, useForwardProps } from "reka-ui";

const props = defineProps<
	AccordionContentProps & { class?: HTMLAttributes["class"] }
>();

const delegatedProps = computed(() => {
	const { class: _, ...delegated } = props;
	return delegated;
});

const forwardedProps = useForwardProps(delegatedProps);
</script>

<template>
	<AccordionContent
		v-slot="slotProps"
		data-slot="accordion-content"
		:class="
			cn(
				'overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
				props.class,
			)
		"
		v-bind="forwardedProps"
	>
		<div :class="cn('pt-0 pb-4', props.class)">
			<slot v-bind="slotProps" />
		</div>
	</AccordionContent>
</template>
