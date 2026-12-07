<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
	<div class="mb-10">
		<p class="text-sm font-semibold uppercase tracking-widest text-primary">
			{{ t("skillsPage.header.eyebrow") }}
		</p>
		<h1 class="df-gradient-text mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
			{{ t("skillsPage.header.h1") }}
		</h1>
		<p class="mt-3 max-w-2xl text-lg text-muted-foreground">
			{{ t("skillsPage.header.tagline") }}
		</p>
	</div>
</template>
