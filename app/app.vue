<script setup lang="ts">
const { locale, localeProperties } = useI18n();
useHead({
	htmlAttrs: { lang: locale, dir: () => localeProperties.value.dir ?? "ltr" },
});
</script>

<template>
	<div>
		<NuxtRouteAnnouncer />
		<NuxtLayout>
			<NuxtPage />
		</NuxtLayout>
	</div>
</template>
