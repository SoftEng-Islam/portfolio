<script setup lang="ts">
import type { TiltTone } from "~/lib/tilt-tone";

withDefaults(defineProps<{ tone?: TiltTone }>(), { tone: "mint" });
</script>

<template>
	<div class="df-tilt-parent" :class="`df-tone--${tone}`">
		<div class="df-tilt-card">
			<div class="df-orbits" aria-hidden="true">
				<span class="df-orbit"></span>
				<span class="df-orbit"></span>
				<span class="df-orbit"></span>
			</div>
			<div class="df-glass" aria-hidden="true"></div>
			<div class="df-card">
				<slot />
			</div>
		</div>
	</div>
</template>
