<script setup lang="ts">
const { t } = useI18n();

useSeoMeta({
	title: () => t("support.title"),
	description: () => t("support.description"),
});
</script>

<template>
	<main class="mx-auto max-w-5xl px-6 pt-12 pb-16 sm:pt-16 sm:pb-20">
		<h1 class="sr-only">{{ t("support.title") }}</h1>
		<SupportOptions />
	</main>
</template>
