<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
	<div class="mt-16 border-t border-border/60 pt-10">
		<RevealOnScroll>
			<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<p class="text-sm text-muted-foreground">
					{{ t("about.cta.text") }}
				</p>
				<NuxtLink
					:to="localePath('/contact')"
					class="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					{{ t("about.cta.link") }}
					<Icon name="lucide:arrow-right" class="size-4 rtl:rotate-180" />
				</NuxtLink>
			</div>
		</RevealOnScroll>
	</div>
</template>
