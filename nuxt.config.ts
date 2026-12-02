// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
	modules: [
		'@formkit/auto-animate/nuxt',
		'@jasy/nuxt',
		'@nuxt/a11y',
		'@nuxt/content',
		'@nuxt/eslint',
		'@nuxt/fonts',
		'@nuxt/hints',
		'@nuxt/icon/module',
		'@nuxt/image',
		'@nuxtjs/color-mode',
		'@nuxtjs/i18n',
		'@nuxtjs/seo',
		'@nuxtjs/turnstile',
		'@tresjs/nuxt',
		'@vueuse/nuxt/module',
		'nuxt-api-party',
		'nuxt-api-shield',
		'nuxt-calendly',
		'nuxt-easy-lightbox',
		'nuxt-marquee',
		'nuxt-qrcode',
		'nuxt-resend',
		'nuxt-security',
		'nuxt-umami',
		'nuxt-vitalizer',
		'shadcn-nuxt',
	],
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	app: {
		pageTransition: { name: "page", mode: "out-in" },
		baseURL: process.env.NUXT_APP_BASE_URL || "/",
	},
	css: ["~/assets/css/main.css"],
	site: {
		url: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
		name: 'Islam Ahmed',
		description: 'Freelance web developer and UI/UX designer. I build fast, clean websites with Vue and Nuxt.',
		defaultLocale: 'en',
		trailingSlash: true,
	},
	routeRules: {
		"/": { prerender: true },
		"/products/**": { swr: 3600, cache: { varies: ["accept"] } },
		"/blog/**": { isr: false },
		"/admin/**": { ssr: false, robots: false },
		"/api/**": { cors: true },
		"/old-page": { redirect: "/new-page" },
	},
	vite: {
		plugins: [tailwindcss()],
		optimizeDeps: {
			include: ["@unhead/schema-org/vue"],
		},
	},
	eslint: {
		config: {
			stylistic: false,
		},
	},
	i18n: {
		defaultLocale: 'en',
		strategy: 'prefix_except_default',
		locales: [
			{ code: 'en', language: 'en-US', name: 'English', dir: 'ltr', file: 'en.json' },
			{ code: 'ar', language: 'ar-EG', name: 'العربية', dir: 'rtl', file: 'ar.json' },
		],
		detectBrowserLanguage: { useCookie: true, cookieKey: 'i18n_redirected', redirectOn: 'root' },
	},
	nitro: {
		storage: {
			shield: { driver: "fs", base: "./shield" }
		}
	},
	// This configuration tells the module not to reach out to the internet
	fonts: {
		defaults: {
			weights: [400, 500, 600, 700],
			styles: ['normal', 'italic'],
			subsets: ['latin', 'latin-ext', 'arabic'],
		},
		experimental: { processCSSVariables: true },
		families: [
			{ name: 'Inter Variable', provider: 'npm' },
			{ name: 'IBM Plex Sans Arabic', provider: 'npm' },
			{ name: 'JetBrains Mono Variable', provider: 'npm' },
		],
	},
	ogImage: {
		zeroRuntime: true, // Disables dynamic server-side image generation
	},
	components: {
		dirs: [
			// Scan top-level component files (e.g. PageTitle.vue)
			{ path: "~/components", pattern: "*.vue", prefix: "" },
			// Scan app-specific components (Navbar, Footer, etc.)
			{ path: "~/components/app", prefix: "App" },
			// shadcn-nuxt handles ~/components/ui via its own registration;
			// excluding it here prevents the NUXT_B3011 duplicate warnings.

			// Only auto-scan non-ui component directories.
			// shadcn-nuxt handles app/components/ui via its own registration.
			{
				path: "~/components/layout",
				prefix: "",
			},
		],
	},
	colorMode: { classSuffix: '', preference: 'dark', fallback: 'dark' },
	shadcn: {
		/**
		 * Prefix for all the imported component.
		 * @default "Ui"
		 */
		prefix: "",
		/**
		 * Directory that the component lives in.
		 * Will respect the Nuxt aliases.
		 * @link https://nuxt.com/docs/api/nuxt-config#alias
		 * @default "@/components/ui"
		 */
		componentDir: "@/components/ui",
	},
	tres: {
		devtools: false,
		glsl: true,
		renderer: 'webgl'
	},
	icon: {
		clientBundle: { scan: true },
		serverBundle: false,
	},
	content: {
		build: {
			markdown: {
				highlight: {
					theme: { default: 'github-light', dark: 'github-dark' },
					langs: ['ts', 'vue', 'bash', 'nix', 'yaml', 'json', 'css', 'html', 'md'],
				},
			},
		},
	},
});
