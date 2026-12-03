<script setup lang="ts">
import type { AccordionItemProps } from "reka-ui";
import type { HTMLAttributes } from "vue";
import { cn } from "cn";
import { AccordionItem, useForwardProps } from "reka-ui";

const props = defineProps<
	AccordionItemProps & { class?: HTMLAttributes["class"] }
>();

const delegatedProps = computed(() => {
	const { class: _, ...delegated } = props;
	return delegated;
});

const forwardedProps = useForwardProps(delegatedProps);
</script>

<template>
	<AccordionItem
		v-slot="slotProps"
		data-slot="accordion-item"
		:class="cn('border-b border-border last:border-b-0', props.class)"
		v-bind="forwardedProps"
	>
		<slot v-bind="slotProps" />
	</AccordionItem>
</template>
