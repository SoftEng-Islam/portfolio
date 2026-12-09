import { queryCollection } from "@nuxt/content/server";

interface ContentSitemapEntry {
	key: string;
	locale: "en" | "ar";
	loc: string;
	lastmod?: Date | string;
}

export default defineSitemapEventHandler(async (event) => {
	const siteUrl = getSiteConfig(event).url;
	const content = await queryCollection(event, "content").all();
	const entries = content.flatMap((page): ContentSitemapEntry[] => {
		if (!("path" in page) || !page.path) return [];
		if ("draft" in page && page.draft) return [];

		const match = page.path.match(/^\/(en|ar)\/(blog|projects)\/(.+)$/);
		if (!match) return [];

		const [, locale, section, slug] = match;
		const routeLocale = locale === "en" ? "" : `/${locale}`;
		const lastmod =
			"updated" in page
				? page.updated
				: "date" in page
					? page.date
					: undefined;
		return [
			{
				key: `${section}/${slug}`,
				locale: locale as ContentSitemapEntry["locale"],
				loc: `${routeLocale}/${section}/${slug}/`,
				lastmod,
			},
		];
	});

	const entriesByKey = new Map<string, ContentSitemapEntry[]>();
	for (const entry of entries) {
		const translations = entriesByKey.get(entry.key) ?? [];
		translations.push(entry);
		entriesByKey.set(entry.key, translations);
	}

	return entries.map((entry) => {
		const translations = entriesByKey.get(entry.key) ?? [];
		const alternatives: Array<{ hreflang: string; href: string }> =
			translations.map((translation) => ({
				hreflang: translation.locale === "en" ? "en-US" : "ar-EG",
				href: new URL(translation.loc, siteUrl).href,
			}));
		const englishPage = translations.find(
			(translation) => translation.locale === "en",
		);

		if (englishPage) {
			alternatives.push({
				hreflang: "x-default",
				href: new URL(englishPage.loc, siteUrl).href,
			});
		}

		return {
			loc: entry.loc,
			_i18nTransform: false as const,
			alternatives,
			...(entry.lastmod ? { lastmod: entry.lastmod } : {}),
		};
	});
});
