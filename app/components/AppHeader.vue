<script setup lang="ts">
const { t, locale, locales, setLocale } = useI18n();
const localePath = useLocalePath();
</script>

<template>
	<header class="p-4 flex justify-between items-center bg-amber-500">
		<NuxtLink :to="localePath('/projects')">{{
			t("nav.projects")
		}}</NuxtLink>

		<button
			v-for="l in locales"
			:key="l.code"
			:disabled="l.code === locale"
			@click="setLocale(l.code)"
		>
			{{ l.name }}
		</button>
	</header>
</template>
