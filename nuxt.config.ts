// https://nuxt.com/docs/api/configuration/nuxt-config

import { fileURLToPath } from 'node:url';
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
		head: {
			meta: [
				// <meta name="viewport" content="width=device-width, initial-scale=1">
				{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
			],
			script: [
				// <script src="https://myawesome-lib.js"></script>
				{ src: 'https://awesome-lib.js' },
			],
			link: [
				// <link rel="stylesheet" href="https://myawesome-lib.css">
				{ rel: 'stylesheet', href: 'https://awesome-lib.css' },
			],
			// please note that this is an area that is likely to change
			style: [
				// <style>:root { color: red }</style>
				{ textContent: ':root { color: red }' },
			],
			noscript: [
				// <noscript>JavaScript is required</noscript>
				{ textContent: 'JavaScript is required' },
			],
		},
	},
	css: ["~/assets/css/main.css",],
	site: {
		url: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
		name: 'Islam Ahmed',
		description: 'Freelance web developer and UI/UX designer. I build fast, clean websites with Vue and Nuxt.',
		defaultLocale: 'en',
		trailingSlash: true,
	},
	alias: {
		'images': fileURLToPath(new URL('./assets/images', import.meta.url)),
		'style': fileURLToPath(new URL('./assets/style', import.meta.url)),
	},
	routeRules: {
		"/": { prerender: true },
		"/products/**": {
			swr: 3600,
			cache: { varies: ["accept"] },
		},
		"/api/**": { cors: true },
	},
	vite: {
		plugins: [
			tailwindcss(),
		],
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
			{ code: 'fr', language: 'fr-FR', name: 'Français', dir: 'ltr', file: 'fr.json' },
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
		processCSSVariables: true,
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
		],
	},
	shadcn: {
		/**
		 * Prefix for all the imported component.
		 * @default "Ui"
		 */
		prefix: '',
		/**
		 * Directory that the component lives in.
		 * Will respect the Nuxt aliases.
		 * @link https://nuxt.com/docs/api/nuxt-config#alias
		 * @default "@/components/ui"
		 */
		componentDir: '@/components/ui'
	},
	colorMode: { classSuffix: '', preference: 'dark', fallback: 'dark' },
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
