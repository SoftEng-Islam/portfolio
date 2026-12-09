import { profileImages } from "~/data/profileImages";

export type ResumeLocale = "en" | "ar" | "fr";
export type ResumeTheme = "light" | "dark";
export type ResumeSkillGroupId = "frontend" | "backend" | "design" | "systems";
export type LocalizedText = Record<ResumeLocale, string>;
export type LocalizedList = Record<ResumeLocale, string[]>;

export interface ResumeExperience {
	role: LocalizedText;
	organization: LocalizedText;
	period: LocalizedText;
	location: LocalizedText;
	details: LocalizedList;
}

export interface ResumeProject {
	name: string;
	role: LocalizedText;
	period: LocalizedText;
	description: LocalizedText;
	technologies: string[];
	url?: string;
}

export interface ResumeEducation {
	institution: LocalizedText;
	qualification: LocalizedText;
	period: LocalizedText;
	details?: LocalizedText;
}

export interface ResumeCertification {
	name: LocalizedText;
	issuer: LocalizedText;
	year: string;
	url?: string;
}

export interface ResumeData {
	profile: {
		name: string;
		headline: LocalizedText;
		location: LocalizedText;
		email: string;
		phone: string;
		website: string;
		photo: string;
		links: Array<{
			label: string;
			url: string;
			featured: boolean;
		}>;
	};
	summary: LocalizedText;
	experience: ResumeExperience[];
	projects: ResumeProject[];
	skillGroups: Array<{
		label: ResumeSkillGroupId;
		skills: string[];
	}>;
	languages: Array<{
		name: LocalizedText;
		proficiency: LocalizedText;
	}>;
	education: ResumeEducation[];
	certifications: ResumeCertification[];
}

export const resumeData: ResumeData = {
	profile: {
		name: "Islam Ahmed",
		headline: {
			en: "Freelance Web Developer & UI/UX Designer",
			ar: "مطوّر ويب مستقل ومصمم واجهات وتجربة المستخدم",
			fr: "Développeur web freelance et designer UI/UX",
		},
		location: {
			en: "Greater Cairo, Egypt",
			ar: "القاهرة الكبرى، مصر",
			fr: "Grand Caire, Égypte",
		},
		email: "softeng.islam@gmail.com",
		phone: "+20 101 484 7334",
		website: "",
		photo: profileImages.resume,
		links: [
			{
				label: "Portfolio",
				url: "",
				featured: true,
			},
			{
				label: "LinkedIn",
				url: "https://www.linkedin.com/in/softeng-islam/",
				featured: true,
			},
			{
				label: "GitHub",
				url: "https://github.com/SoftEng-Islam",
				featured: true,
			},
			{
				label: "CodePen",
				url: "https://codepen.io/SoftEng-Islam",
				featured: true,
			},
			{
				label: "X",
				url: "https://x.com/SoftEng_Islam",
				featured: false,
			},
			{
				label: "Facebook",
				url: "https://www.facebook.com/SoftEng.Islam/",
				featured: false,
			},
			{
				label: "Reddit",
				url: "https://www.reddit.com/user/SoftEng_Islam/",
				featured: false,
			},
			{
				label: "WhatsApp",
				url: "https://wa.me/201014847334",
				featured: false,
			},
			{
				label: "Telegram",
				url: "https://t.me/softeng_islam",
				featured: false,
			},
		],
	},
	summary: {
		en: "Freelance web developer and UI/UX designer with 8+ years of experience creating responsive, accessible websites and product interfaces. Combines design thinking with Vue/Nuxt engineering and a focus on maintainable delivery. Based in Greater Cairo and available for remote collaboration worldwide.",
		ar: "مطوّر ويب مستقل ومصمم UI/UX بخبرة تزيد على 8 سنوات في بناء مواقع وواجهات منتجات متجاوبة وسهلة الوصول. أجمع بين التفكير التصميمي والتطوير باستخدام Vue وNuxt مع التركيز على حلول قابلة للصيانة. أقيم في القاهرة الكبرى وأعمل عن بُعد مع العملاء حول العالم.",
		fr: "Développeur web freelance et designer UI/UX avec plus de 8 ans d'expérience dans la création de sites et d'interfaces produits accessibles et adaptatifs. J'associe réflexion design et développement Vue/Nuxt, avec une attention particulière à la maintenabilité. Basé dans le Grand Caire, je collabore à distance dans le monde entier.",
	},
	experience: [
		{
			role: {
				en: "Freelance Web Developer & UI/UX Designer",
				ar: "مطوّر ويب مستقل ومصمم UI/UX",
				fr: "Développeur web freelance et designer UI/UX",
			},
			organization: {
				en: "Independent",
				ar: "عمل مستقل",
				fr: "Indépendant",
			},
			period: {
				en: "2017 – Present",
				ar: "2017 – الآن",
				fr: "2017 – aujourd'hui",
			},
			location: {
				en: "Remote · Greater Cairo, Egypt",
				ar: "عن بُعد · القاهرة الكبرى، مصر",
				fr: "À distance · Grand Caire, Égypte",
			},
			details: {
				en: [
					"Build and maintain responsive web applications and content platforms with Vue, Nuxt, and TypeScript.",
					"Take projects from interface planning and visual design through implementation, accessibility checks, and handover.",
					"Work directly with clients to clarify requirements, agree on scope, and communicate progress throughout delivery.",
				],
				ar: [
					"بناء وصيانة تطبيقات ويب ومنصات محتوى متجاوبة باستخدام Vue وNuxt وTypeScript.",
					"تنفيذ المشاريع بدءًا من تخطيط الواجهة والتصميم البصري وصولًا إلى التطوير وفحوصات سهولة الوصول والتسليم.",
					"التعاون مباشرةً مع العملاء لتوضيح المتطلبات وتحديد نطاق العمل ومشاركة التقدم خلال التنفيذ.",
				],
				fr: [
					"Créer et maintenir des applications web adaptatives et des plateformes de contenu avec Vue, Nuxt et TypeScript.",
					"Accompagner les projets de la conception d'interface au développement, aux vérifications d'accessibilité et à la livraison.",
					"Échanger directement avec les clients pour clarifier les besoins, définir le périmètre et communiquer l'avancement.",
				],
			},
		},
	],
	projects: [
		{
			name: "OpenQuery",
			role: {
				en: "Creator & maintainer",
				ar: "المطوّر والقائم على المشروع",
				fr: "Créateur et mainteneur",
			},
			period: {
				en: "2026",
				ar: "2026",
				fr: "2026",
			},
			description: {
				en: "A technical blog and notes platform with English and Arabic RTL publishing, built with Nuxt 4, Nuxt Content, and SQLite.",
				ar: "منصة للمقالات التقنية والملاحظات تدعم النشر بالإنجليزية والعربية واتجاه RTL، مبنية باستخدام Nuxt 4 وNuxt Content وSQLite.",
				fr: "Une plateforme de blog technique et de notes avec publication en anglais et en arabe RTL, développée avec Nuxt 4, Nuxt Content et SQLite.",
			},
			technologies: ["Nuxt 4", "Nuxt Content", "SQLite", "Tailwind CSS"],
			url: "https://openquery.dev",
		},
		{
			name: "Personal Portfolio",
			role: {
				en: "Design & development",
				ar: "التصميم والتطوير",
				fr: "Design et développement",
			},
			period: {
				en: "2026",
				ar: "2026",
				fr: "2026",
			},
			description: {
				en: "A multilingual portfolio and project catalog designed in Figma and built with Nuxt 4, Tailwind CSS, and shadcn-vue.",
				ar: "موقع شخصي متعدد اللغات وكتالوج للمشاريع، صُمّم في Figma وبُني باستخدام Nuxt 4 وTailwind CSS وshadcn-vue.",
				fr: "Un portfolio multilingue et un catalogue de projets conçus dans Figma et développés avec Nuxt 4, Tailwind CSS et shadcn-vue.",
			},
			technologies: ["Nuxt 4", "Vue 3", "Tailwind CSS", "shadcn-vue"],
			url: "",
		},
		{
			name: "nixxin",
			role: {
				en: "Open-source configuration",
				ar: "إعداد مفتوح المصدر",
				fr: "Configuration open source",
			},
			period: {
				en: "2024",
				ar: "2024",
				fr: "2024",
			},
			description: {
				en: "A flake-based NixOS configuration that makes a complete Hyprland desktop reproducible from a single command.",
				ar: "إعداد NixOS قائم على Flake يجعل بيئة Hyprland متكاملة قابلة للاستنساخ بأمر واحد.",
				fr: "Une configuration NixOS basée sur Flake qui rend un bureau Hyprland complet reproductible en une commande.",
			},
			technologies: ["NixOS", "Nix Flakes", "Hyprland"],
		},
	],
	skillGroups: [
		{
			label: "frontend",
			skills: [
				"Vue 3",
				"Nuxt",
				"TypeScript",
				"JavaScript",
				"HTML5",
				"CSS3",
				"Tailwind CSS",
			],
		},
		{
			label: "backend",
			skills: [
				"Node.js",
				"REST APIs",
				"SQLite",
				"PostgreSQL",
				"Nuxt Content",
			],
		},
		{
			label: "design",
			skills: [
				"Figma",
				"UI/UX Design",
				"Design Systems",
				"Accessibility",
			],
		},
		{
			label: "systems",
			skills: ["Linux", "NixOS", "Nix Flakes", "Shell Scripting", "Git"],
		},
	],
	languages: [
		{
			name: {
				en: "Arabic",
				ar: "العربية",
				fr: "Arabe",
			},
			proficiency: {
				en: "Native",
				ar: "اللغة الأم",
				fr: "Langue maternelle",
			},
		},
		{
			name: {
				en: "English",
				ar: "الإنجليزية",
				fr: "Anglais",
			},
			proficiency: {
				en: "Fluent",
				ar: "طلاقة",
				fr: "Courant",
			},
		},
	],
	education: [],
	certifications: [],
};

export function getResumeProfile(siteUrl: string): ResumeData["profile"] {
	return {
		...resumeData.profile,
		website: siteUrl,
		links: resumeData.profile.links.map((link) =>
			link.label === "Portfolio" ? { ...link, url: siteUrl } : link,
		),
	};
}

export function getResumeProjects(siteUrl: string): ResumeProject[] {
	return resumeData.projects.map((project) =>
		project.name === "Personal Portfolio"
			? { ...project, url: siteUrl }
			: project,
	);
}
