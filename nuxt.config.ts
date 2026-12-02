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
		'@vite-pwa/nuxt',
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
		url: process.env.NUXT_PUBLIC_SITE_URL || "https://openquery.dev",
		name: "Islam Ahmed - Portfolio",
		description:
			"Web development insights, tutorials, and thoughts from Islam Ahmed (@SoftEng)",
		defaultLocale: "en",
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
		locales: [
			{ code: "en", language: "en-US", name: "English", dir: "ltr" },
			{ code: "ar", language: "ar-EG", name: "العربية", dir: "rtl" },
		],
		defaultLocale: "en",
		strategy: "prefix_except_default",
	},
	nitro: {
		storage: {
			shield: { driver: "fs", base: "./shield" }
		}
	},
	// This configuration tells the module not to reach out to the internet
	fonts: {
		defaults: {
			weights: [400],
			styles: ["normal", "italic"],
			subsets: [
				"cyrillic-ext",
				"cyrillic",
				"greek-ext",
				"greek",
				"vietnamese",
				"latin-ext",
				"latin",
			],
		},
		experimental: {
			processCSSVariables: true,
		},
		families: [
			// Automatically resolved if @fontsource/roboto is in your package.json
			{ name: "Roboto", provider: "npm" },
			// Variable fonts are also supported
			{ name: "Inter Variable", provider: "npm" },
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
		devtools: true,
		glsl: true,
		renderer: 'webgl'
	},
	pwa: {
		workbox: {
			globStrict: false,
			globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,woff,woff2}'],
		},
	},
});
