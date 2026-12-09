// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
import { useNuxt } from "nuxt/kit";

const umamiConfigured = Boolean(
	(process.env.NUXT_UMAMI_ID || process.env.NUXT_PUBLIC_UMAMI_ID) &&
		(process.env.NUXT_UMAMI_HOST || process.env.NUXT_PUBLIC_UMAMI_HOST),
);
const configuredSiteUrl = process.env.NUXT_PUBLIC_SITE_URL?.trim();

if (process.env.NODE_ENV === "production" && !configuredSiteUrl) {
	throw new Error(
		"Set NUXT_PUBLIC_SITE_URL to the production HTTPS origin before building.",
	);
}

const siteUrl = configuredSiteUrl
	? new URL(configuredSiteUrl)
	: new URL("http://localhost:3000");

if (
	siteUrl.pathname !== "/" ||
	siteUrl.search ||
	siteUrl.hash ||
	(process.env.NODE_ENV === "production" && siteUrl.protocol !== "https:")
) {
	throw new Error(
		"NUXT_PUBLIC_SITE_URL must be an origin (for example https://portfolio.example).",
	);
}

export default defineNuxtConfig({
	modules: [
		// Order matters here: i18n and SEO (which includes the sitemap) must come before content.
		"@nuxtjs/i18n",
		"@nuxtjs/seo",
		"@nuxt/content",
		"@formkit/auto-animate/nuxt",
		"@jasy/nuxt",
		"@nuxt/a11y",
		"@nuxt/eslint",
		"@nuxt/fonts",
		"@nuxt/hints",
		"@nuxt/icon/module",
		"@nuxt/image",
		"@nuxtjs/color-mode",
		"@vueuse/nuxt/module",
		"nuxt-calendly",
		"nuxt-easy-lightbox",
		"nuxt-marquee",
		"nuxt-security",
		...(umamiConfigured ? ["nuxt-umami"] : []),
		"nuxt-vitalizer",
		"shadcn-nuxt",
	],
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	app: {
		pageTransition: { name: "page", mode: "out-in" },
		baseURL: process.env.NUXT_APP_BASE_URL || "/",
	},
	runtimeConfig: {
		public: {
			support: {
				instapayUrl: "",
				cardCheckoutUrl: "",
				buyMeACoffeeUrl: "",
				koFiUrl: "",
				githubSponsorsUrl: "",
				patreonUrl: "",
			},
		},
	},
	css: ["~/assets/css/main.css"],
	site: {
		url: siteUrl.origin,
		name: "Islam Ahmed",
		description:
			"Freelance web developer and UI/UX designer with 8+ years of experience building accessible Vue and Nuxt products. Based in Greater Cairo, available worldwide.",
		defaultLocale: "en",
		trailingSlash: true,
	},
	sitemap: {
		sources: ["/api/__sitemap__/content"],
	},
	routeRules: {
		"/": { prerender: true },
		"/ar": { prerender: true },
	},
	vite: {
		plugins: [tailwindcss()],
		dev: {
			sourcemap: {
				css: false,
			},
		},
	},
	hooks: {
		"modules:done": () => {
			useNuxt().hook("vite:extendConfig", (config) => {
				const optimizeDeps = config.optimizeDeps;
				if (optimizeDeps && Array.isArray(optimizeDeps.include)) {
					optimizeDeps.include = optimizeDeps.include.filter(
						(entry) => !entry.startsWith("@nuxtjs/mdc > "),
					);
				}
			});
		},
		"vite:extendConfig": (config) => {
			// Nuxt currently adds this deprecated Vite key; use dev.sourcemap.css instead.
			if (config.css) delete config.css.devSourcemap;
		},
	},
	eslint: {
		config: {
			stylistic: false,
		},
	},
	i18n: {
		defaultLocale: "en",
		strategy: "prefix_except_default",
		locales: [
			{
				code: "en",
				language: "en-US",
				name: "English",
				dir: "ltr",
				file: "en.json",
			},
			{
				code: "ar",
				language: "ar-EG",
				name: "العربية",
				dir: "rtl",
				file: "ar.json",
			},
			{
				code: "fr",
				language: "fr-FR",
				name: "Français",
				dir: "ltr",
				file: "fr.json",
			},
		],
		detectBrowserLanguage: {
			useCookie: true,
			cookieKey: "i18n_redirected",
			redirectOn: "root",
		},
	},
	fonts: {
		defaults: {
			styles: ["normal"],
			subsets: ["latin", "latin-ext", "arabic"],
		},
		families: [
			{ name: "DM Sans", provider: "google" },
			{ name: "Space Grotesk", provider: "google" },
			{ name: "IBM Plex Sans Arabic", provider: "google" },
			{ name: "JetBrains Mono", provider: "google" },
		],
	},
	ogImage: {
		enabled: false,
		zeroRuntime: true, // Disables dynamic server-side image generation
	},
	components: {
		dirs: [
			// Top-level components in app/components only.
			// shadcn-nuxt handles app/components/ui via its own registration.
			{
				path: "~/components",
				pattern: "*.{vue,ts,tsx,js,jsx,mts,mjs}",
				prefix: "",
			},
			{
				path: "~/components/home",
				prefix: "",
			},
			{
				path: "~/components/about",
				prefix: "",
			},
			{
				path: "~/components/skills",
				prefix: "",
			},
		],
	},
	shadcn: {
		prefix: "",
		componentDir: "@/components/ui",
	},
	colorMode: { classSuffix: "", preference: "dark", fallback: "dark" },
	icon: {
		// Finds icons written as literal names in your components.
		// Icons that come from content/data/*.yml are dynamic, so they load
		// from the server bundle (the default), not from this scan.
		clientBundle: { scan: true },
	},
	content: {
		build: {
			markdown: {
				highlight: {
					theme: { default: "github-light", dark: "github-dark" },
					langs: [
						"ts",
						"vue",
						"bash",
						"nix",
						"yaml",
						"json",
						"css",
						"html",
						"md",
					],
				},
			},
		},
	},
	security: {
		headers: {
			contentSecurityPolicy: {
				// Nuxt Content uses SQLite WASM for client-side collection queries.
				"script-src": [
					"'self'",
					"https:",
					"'unsafe-inline'",
					"'strict-dynamic'",
					"'nonce-{{nonce}}'",
					"'wasm-unsafe-eval'",
				],
			},
		},
	},
});
