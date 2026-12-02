// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: [
		'@nuxt/icon/module',
		'@nuxt/eslint',
		'@nuxt/fonts',
		'@nuxt/image',
		'@nuxt/content',
		'@nuxt/hints',
		'@nuxtjs/color-mode',
		'@nuxtjs/seo',
		'@nuxtjs/i18n',
		'@vueuse/nuxt/module',
		'shadcn-nuxt',
		'nuxt-resend',
		'@nuxt/a11y',
		'@nuxtjs/turnstile',
		'@formkit/auto-animate/nuxt',
		'nuxt-umami',
		'nuxt-security',
		'nuxt-api-shield',
		'nuxt-qrcode',
		'nuxt-vitalizer',
		'nuxt-calendly',
		'nuxt-marquee',
		'@jasy/nuxt',
		'@tresjs/nuxt',
		'nuxt-api-party',
		'nuxt-easy-lightbox'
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
	},
});
