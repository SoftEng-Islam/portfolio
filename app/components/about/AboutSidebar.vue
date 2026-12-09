<script setup lang="ts">
import { profileImages } from "~/data/profileImages";

const { t } = useI18n();

const facts = computed(() => [
	{ label: t("about.facts.locationLabel"),     value: t("about.facts.location") },
	{ label: t("about.facts.experienceLabel"),   value: t("about.facts.experience") },
	{ label: t("about.facts.focusLabel"),        value: t("about.facts.focus") },
	{ label: t("about.facts.languagesLabel"),    value: t("about.facts.languages") },
	{ label: t("about.facts.availabilityLabel"), value: t("about.facts.availability") },
]);
</script>

<template>
	<aside class="flex flex-col gap-6">
		<img
			:src="profileImages.about"
			:alt="t('resume.photoAlt')"
			width="800"
			height="1000"
			class="aspect-[4/5] w-full max-w-[220px] self-center rounded-3xl object-cover ring-1 ring-primary/20 sm:self-start"
		/>

		<!-- Quick-facts card -->
		<div class="rounded-2xl border bg-card p-5 shadow-sm">
			<p class="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
				{{ t("about.facts.title") }}
			</p>
			<dl class="flex flex-col gap-3">
				<div
					v-for="fact in facts"
					:key="fact.label"
					class="flex flex-col gap-0.5"
				>
					<dt class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
						{{ fact.label }}
					</dt>
					<dd class="text-sm font-medium text-foreground">
						{{ fact.value }}
					</dd>
				</div>
			</dl>
		</div>
	</aside>
</template>
