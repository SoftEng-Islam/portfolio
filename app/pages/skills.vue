<script setup lang="ts">
import type { SkillItem } from "~/components/skills/SkillsGrid.vue";
import type { FilterOption } from "~/components/skills/SkillsFilter.vue";

const { t, locale } = useI18n();
const localePath = useLocalePath();

useSeoMeta({
	title:         () => t("skillsPage.seo.title"),
	description:   () => t("skillsPage.seo.description"),
	ogTitle:       () => t("skillsPage.seo.title"),
	ogDescription: () => t("skillsPage.seo.description"),
});

// ── Map YAML stem/order → filter key ────────────────────────
const stemToFilter: Record<string, string> = {
	"1": "frontend",
	"2": "data",
	"3": "design",
	"4": "tools",
	"5": "backend",
	"6": "devops",
	"7": "testing",
	"8": "ai",
};

// ── Skill notes (not in YAML, would need bilingual support) ─
// Keys: `${category}:${name}` → note text
const notes: Record<string, Record<string, string>> = {
	en: {
		"frontend:Vue 3":        "Component composition, Composables, SSR and SSG via Nuxt",
		"frontend:Nuxt":         "Full-stack apps, content sites, API routes, Nuxt Content",
		"frontend:TypeScript":   "Strict mode, generics, Zod schemas, full type coverage",
		"frontend:Tailwind CSS": "Utility-first, custom design systems, v4 @theme blocks",
		"frontend:shadcn-vue":   "Customised component library on top of Reka UI",
		"frontend:Pinia":        "State management, composable stores, SSR hydration",
		"tools:Git":             "Conventional commits, branching strategy, monorepos",
		"tools:NixOS":           "Flake-based config, reproducible desktops with Hyprland",
		"tools:Shell scripting": "Bash/Zsh automation scripts, dotfile management",
		"tools:Linux":           "Daily driver for 8+ years, system administration",
		"backend:Node.js":       "REST APIs, server-side rendering, CLI tooling",
		"design:Figma":          "Component libraries, auto-layout, design tokens",
		"devops:GitHub Actions": "CI/CD pipelines, automated testing and deploys",
		"devops:Vercel":         "Edge deployments, preview URLs, environment config",
	},
	ar: {
		"frontend:Vue 3":        "تركيب المكوّنات والـ Composables والـ SSR عبر Nuxt",
		"frontend:Nuxt":         "تطبيقات متكاملة ومواقع محتوى ومسارات API",
		"frontend:TypeScript":   "الوضع الصارم والأنواع العامة ومخططات Zod",
		"frontend:Tailwind CSS": "نظام أدوات مساعدة وأنظمة تصميم مخصصة",
		"frontend:shadcn-vue":   "مكتبة مكوّنات مخصصة فوق Reka UI",
		"frontend:Pinia":        "إدارة الحالة والمخازن القابلة للتركيب",
		"tools:Git":             "كوميتات منتظمة واستراتيجية تفريع وـ Monorepo",
		"tools:NixOS":           "إعداد قائم على Flake وسطح مكتب Hyprland قابل للاستنساخ",
		"tools:Shell scripting": "سكريبتات أتمتة Bash/Zsh وإدارة الـ Dotfiles",
		"tools:Linux":           "نظام عمل يومي لأكثر من 8 سنوات",
		"backend:Node.js":       "REST APIs وعرض من طرف الخادم وأدوات CLI",
		"design:Figma":          "مكتبات مكوّنات وتخطيط تلقائي ورموز تصميم",
		"devops:GitHub Actions": "خطوط CI/CD واختبار آلي ونشر تلقائي",
		"devops:Vercel":         "نشر Edge وروابط معاينة وإعداد بيئات",
	},
};

// ── Fetch and flatten all skill groups ──────────────────────
interface RawSkillItem { name: string; icon?: string; level?: number; learning?: boolean }
interface RawGroup { stem?: string; order?: number; title?: unknown; items?: RawSkillItem[] }

const { data: allSkills } = await useAsyncData(
	() => `skills-page-${locale.value}`,
	async () => {
		const groups = (await queryCollection("skills").all()) as unknown as RawGroup[];

		const flat: SkillItem[] = [];
		for (const group of groups) {
			const stem = (group.stem ?? "").replace(/^.*?(\d+).*$/, "$1");
			const category = stemToFilter[stem] ?? "tools";
			const lang = locale.value as "en" | "ar";

			for (const item of group.items ?? []) {
				const noteKey = `${category}:${item.name}`;
				flat.push({
					name:     item.name,
					icon:     item.icon,
					level:    item.level ?? 50,
					learning: item.learning ?? false,
					category,
					note:     notes[lang]?.[noteKey] ?? notes.en?.[noteKey],
				});
			}
		}
		return flat;
	},
	{ watch: [locale] },
);

const skills = computed(() => allSkills.value ?? []);

// ── Filter options ───────────────────────────────────────────
const filterKeys = ["all", "frontend", "backend", "data", "design", "tools", "devops", "testing", "ai"];

const filterOptions = computed<FilterOption[]>(() =>
	filterKeys.map((key) => ({
		key,
		labelKey: key,
		count:
			key === "all"
				? skills.value.length
				: skills.value.filter((s) => s.category === key).length,
	})).filter((o) => o.count > 0),
);

const activeFilter = ref("all");
// Reset to "all" when locale changes
watch(locale, () => { activeFilter.value = "all"; });
</script>

<template>
	<main class="mx-auto max-w-6xl px-6 py-16">

		<SkillsHeader />

		<!-- Core stack highlight -->
		<SkillsCore :items="skills" />

		<!-- Currently learning -->
		<SkillsLearning :items="skills" />

		<!-- Sticky filter bar -->
		<SkillsFilter
			v-model="activeFilter"
			:options="filterOptions"
		/>

		<!-- Skill grid with auto-animate -->
		<RevealOnScroll>
			<SkillsGrid
				:items="skills"
				:active-filter="activeFilter"
			/>
		</RevealOnScroll>

		<!-- Daily tools marquee -->
		<SkillsTools />

		<!-- Slim CTA -->
		<div class="mt-16 border-t border-border/60 pt-10">
			<RevealOnScroll>
				<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<p class="text-sm text-muted-foreground">
						{{ t("skillsPage.cta.text") }}
					</p>
					<NuxtLink
						:to="localePath('/contact')"
						class="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						{{ t("skillsPage.cta.link") }}
						<Icon name="lucide:arrow-right" class="size-4 rtl:rotate-180" />
					</NuxtLink>
				</div>
			</RevealOnScroll>
		</div>

	</main>
</template>
