<script setup lang="ts">
import { resumeData } from "~/data/resume";
import {
	portfolioShareImage,
	profileImages,
} from "~/data/profileImages";

const { locale, localeProperties } = useI18n();
const colorTheme = usePortfolioTheme();
const route = useRoute();
const runtimeConfig = useRuntimeConfig();
const siteConfig = useSiteConfig();
const siteBaseUrl = new URL(runtimeConfig.app.baseURL, siteConfig.url);
const sitePathUrl = (path: string) =>
	new URL(path.replace(/^\/+/, ""), siteBaseUrl).href;
const canonicalUrl = computed(() => {
	const path = route.path.replace(/^\/+|\/+$/g, "");
	return sitePathUrl(path ? `${path}/` : "");
});
const shareImage = sitePathUrl(portfolioShareImage);

useSeoMeta({
	ogUrl: canonicalUrl,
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
		url: sitePathUrl(""),
		image: sitePathUrl(profileImages.about),
		jobTitle: resumeData.profile.headline.en,
		description: resumeData.summary.en,
		sameAs: resumeData.profile.links
			.filter((link) => link.label !== "Portfolio")
			.map((link) => link.url),
	}),
]);

useHead({
	link: [{ rel: "canonical", href: canonicalUrl }],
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
