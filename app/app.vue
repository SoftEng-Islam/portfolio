<script setup lang="ts">
import { resumeData } from "~/data/resume";
import {
	portfolioShareImage,
	profileImages,
} from "~/data/profileImages";

const { locale, localeProperties } = useI18n();
const colorTheme = usePortfolioTheme();
const siteConfig = useSiteConfig();
const shareImage = new URL(portfolioShareImage, siteConfig.url).href;

useSeoMeta({
	ogImage: shareImage,
	ogImageAlt: "Islam Ahmed — Freelance Web Developer & UI/UX Designer",
	ogImageWidth: "1200",
	ogImageHeight: "630",
	twitterCard: "summary_large_image",
	twitterImage: shareImage,
	twitterImageAlt: "Islam Ahmed — Freelance Web Developer & UI/UX Designer",
});

useSchemaOrg([
	definePerson({
		name: resumeData.profile.name,
		url: siteConfig.url,
		image: new URL(profileImages.about, siteConfig.url).href,
		jobTitle: resumeData.profile.headline.en,
		description: resumeData.summary.en,
		sameAs: resumeData.profile.links
			.filter((link) => link.label !== "Portfolio")
			.map((link) => link.url),
	}),
]);

useHead({
	htmlAttrs: {
		lang: locale,
		dir: () => localeProperties.value.dir ?? "ltr",
		"data-theme": () => colorTheme.value,
	},
});
</script>

<template>
	<div>
		<!-- <NuxtRouteAnnouncer /> -->
		<NuxtLayout>
			<NuxtPage />
		</NuxtLayout>
	</div>
</template>
