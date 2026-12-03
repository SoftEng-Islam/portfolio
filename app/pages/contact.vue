<script setup lang="ts">
const { t } = useI18n();

useSeoMeta({ title: () => t("nav.contact") });
</script>

<template>
	<main
		class="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center"
	>
		<RevealOnScroll>
			<h1 class="df-gradient-text text-5xl font-extrabold">
				{{ t("nav.contact") }}
			</h1>
			<p class="mt-6 text-xl text-muted-foreground">
				{{ t("contact.description") }}
			</p>
		</RevealOnScroll>
	</main>
</template>
