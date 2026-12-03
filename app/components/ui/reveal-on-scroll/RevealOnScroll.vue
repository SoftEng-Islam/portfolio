<script setup lang="ts">
const el = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | undefined;

onMounted(() => {
	if (!el.value) return;
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		el.value.classList.add("is-visible");
		return;
	}
	observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				entry.target.classList.add("is-visible");
				observer?.unobserve(entry.target);
			});
		},
		{ root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
	);
	observer.observe(el.value);
});

onBeforeUnmount(() => {
	observer?.disconnect();
});
</script>

<template>
	<div ref="el" class="df-reveal">
		<slot />
	</div>
</template>
