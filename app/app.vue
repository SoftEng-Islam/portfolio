<!-- <script setup lang="ts">
const { locale, localeProperties } = useI18n();
const colorTheme = usePortfolioTheme();
useHead({
	htmlAttrs: {
		lang: locale,
		dir: () => localeProperties.value.dir ?? "ltr",
		"data-theme": () => colorTheme.value,
	},
});
</script> -->

<template>
	<div>
		<!-- <NuxtRouteAnnouncer /> -->
		<NuxtLayout>
			<NuxtPage />
		</NuxtLayout>
	</div>
</template>
