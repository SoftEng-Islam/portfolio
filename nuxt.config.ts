// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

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
		"@nuxtjs/turnstile",
		"@vueuse/nuxt/module",
		"nuxt-api-party",
		"nuxt-api-shield",
		"nuxt-calendly",
		"nuxt-easy-lightbox",
		"nuxt-marquee",
		"nuxt-qrcode",
		"nuxt-resend",
		"nuxt-security",
		"nuxt-umami",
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
		url: process.env.NUXT_PUBLIC_SITE_URL || "http://localhost:3000",
		name: "Islam Ahmed",
		description:
			"Freelance web developer and UI/UX designer. I build fast, clean websites with Vue and Nuxt.",
		defaultLocale: "en",
		trailingSlash: true,
	},
	routeRules: {
		"/": { prerender: true },
		"/ar": { prerender: true },
	},
	vite: {
		plugins: [tailwindcss()],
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
	nitro: {
		storage: {
			// Local rate-limit data. Add `shield/` to .gitignore.
			// Switch to a KV driver when you choose a host.
			shield: { driver: "fs", base: "./shield" },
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
				path: "~/components/layout",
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
