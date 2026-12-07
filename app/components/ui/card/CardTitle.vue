<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { cn } from "cn";

const props = defineProps<{
	class?: HTMLAttributes["class"];
	level?: 2 | 3 | 4 | 5 | 6;
}>();
const headingTag = computed(() => `h${props.level ?? 3}`);
</script>

<template>
	<component
		:is="headingTag"
		data-slot="card-title"
		:class="cn('leading-none font-semibold', props.class)"
	>
		<slot />
	</component>
</template>
