<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
	<section class="border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<RevealOnScroll>
			<div
				class="rounded-3xl bg-primary px-8 py-12 text-center text-primary-foreground sm:px-12"
			>
			<h2 class="text-3xl font-bold tracking-tight">
				{{ t("home.work.title") }}
			</h2>
			<p class="mx-auto mt-4 max-w-xl text-primary-foreground/80">
				{{ t("home.work.description") }}
			</p>
			<NuxtLink
				:to="localePath('/contact')"
				class="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-background px-8 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
			>
				{{ t("home.work.cta") }}
				<Icon name="lucide:arrow-right" class="size-4 rtl:rotate-180" />
			</NuxtLink>
			</div>
			</RevealOnScroll>
		</div>
	</section>
</template>
