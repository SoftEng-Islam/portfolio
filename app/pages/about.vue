<script setup lang="ts">
const { t } = useI18n();

useSeoMeta({
	title:          () => t("about.seo.title"),
	description:    () => t("about.seo.description"),
	ogTitle:        () => t("about.seo.title"),
	ogDescription:  () => t("about.seo.description"),
	ogType:         "profile",
});
</script>

<template>
	<main class="mx-auto max-w-5xl px-6 py-16">

		<!-- Compact page header — no card, no buttons -->
		<AboutHeader />

		<!--
			Two-column editorial layout on desktop:
			  left  (sticky) — portrait + quick-facts card  (~280px)
			  right (scroll) — narrative content
			Single column on mobile.
		-->
		<div class="lg:grid lg:grid-cols-[280px_1fr] lg:items-start lg:gap-14">

			<!-- Sidebar — sticky on desktop -->
			<div class="mb-12 lg:sticky lg:top-24 lg:mb-0">
				<AboutSidebar />
			</div>

			<!-- Main narrative content -->
			<div>
				<AboutContent />
				<AboutCtaStrip />
			</div>

		</div>
	</main>
</template>
