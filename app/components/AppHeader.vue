<script setup lang="ts">
import { onClickOutside } from "@vueuse/core";
import type { PortfolioColorTheme } from "~/composables/usePortfolioTheme";

const { t, locale, locales, setLocale } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const colorMode = useColorMode();
const siteConfig = useSiteConfig();
const colorTheme = usePortfolioTheme();

const navItems = computed(() => [
	{ label: t("nav.home"), to: "/" },
	{ label: t("nav.about"), to: "/about" },
	{ label: t("nav.skills"), to: "/skills" },
	{ label: t("nav.projects"), to: "/projects" },
	{ label: t("nav.blog"), to: "/blog" },
	{ label: t("nav.resume"), to: "/resume" },
	{ label: t("nav.contact"), to: "/contact" },
]);

const isActive = (to: string) => {
	const path = localePath(to);
	return path === "/"
		? route.path === "/"
		: route.path === path || route.path.startsWith(`${path}/`);
};

const initials = computed(() => {
	const parts = siteConfig.name?.trim().split(/\s+/) ?? [];
	return (
		parts
			.slice(0, 2)
			.map((p) => p[0])
			.join("")
			.toUpperCase() || "•"
	);
});

const themeOptions: { id: PortfolioColorTheme; color: string }[] = [
	{ id: "default", color: "oklch(0.205 0 0)" },
	{ id: "depthfold", color: "#00ffd6" },
	{ id: "ocean", color: "#3b82f6" },
	{ id: "forest", color: "#10b981" },
	{ id: "sunset", color: "#f97316" },
	{ id: "violet", color: "#8b5cf6" },
];

const headerRef = ref<HTMLElement | null>(null);
const langOpen = ref(false);
const themeOpen = ref(false);
const mobileOpen = ref(false);

onClickOutside(headerRef, () => {
	langOpen.value = false;
	themeOpen.value = false;
	mobileOpen.value = false;
});

const selectLocale = (code: string) => {
	setLocale(code as typeof locale.value);
	langOpen.value = false;
	mobileOpen.value = false;
};

const selectTheme = (id: PortfolioColorTheme) => {
	colorTheme.value = id;
	themeOpen.value = false;
};

const toggleColorMode = () => {
	colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
};

const iconBtnClass =
	"inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground";
</script>

<template>
	<header
		ref="headerRef"
		class="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/60"
	>
		<div
			class="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6"
		>
			<NuxtLink
				:to="localePath('/')"
				class="flex min-w-0 items-center gap-3"
			>
				<div
					class="grid size-10 shrink-0 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary ring-2 ring-primary/30"
					aria-hidden="true"
				>
					{{ initials }}
				</div>
				<div class="min-w-0 leading-tight">
					<p
						class="truncate text-sm font-semibold text-foreground"
						:class="{ 'df-brand': colorTheme === 'depthfold' }"
					>
						{{ siteConfig.name }}
					</p>
					<p
						class="hidden truncate text-xs text-muted-foreground sm:block"
					>
						{{ t("hero.role") }}
					</p>
				</div>
			</NuxtLink>

			<nav
				:aria-label="t('header.navigation')"
				class="ms-6 hidden items-center gap-1 xl:flex"
			>
				<NuxtLink
					v-for="item in navItems"
					:key="item.to"
					:to="localePath(item.to)"
					:aria-current="isActive(item.to) ? 'page' : undefined"
					class="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
					:class="{
						'bg-accent font-medium text-foreground': isActive(
							item.to,
						),
					}"
				>
					{{ item.label }}
				</NuxtLink>
			</nav>

			<div class="ms-auto flex items-center gap-1.5">
				<button
					type="button"
					:class="iconBtnClass"
					:aria-label="t('header.colorTheme')"
					:title="t('header.colorTheme')"
					@click="toggleColorMode"
				>
					<Icon
						:name="
							colorMode.value === 'dark'
								? 'lucide:moon'
								: 'lucide:sun'
						"
						class="size-4"
					/>
				</button>

				<div class="relative">
					<button
						type="button"
						:class="iconBtnClass"
						:aria-label="t('header.colorTheme')"
						:title="t('header.colorTheme')"
						:aria-expanded="themeOpen"
						@click="themeOpen = !themeOpen"
					>
						<Icon name="lucide:palette" class="size-4" />
					</button>
					<div
						v-if="themeOpen"
						class="absolute end-0 top-full z-50 mt-2 w-44 rounded-xl border border-border bg-popover p-1.5 shadow-lg"
					>
						<button
							v-for="opt in themeOptions"
							:key="opt.id"
							type="button"
							class="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-popover-foreground transition-colors hover:bg-accent"
							@click="selectTheme(opt.id)"
						>
							<span
								class="size-4 shrink-0 rounded-full ring-1 ring-border"
								:style="{ backgroundColor: opt.color }"
								aria-hidden="true"
							/>
							<span class="flex-1 text-start">{{
								t(`themes.${opt.id}`)
							}}</span>
							<Icon
								v-if="colorTheme === opt.id"
								name="lucide:check"
								class="size-4 text-primary"
							/>
						</button>
					</div>
				</div>

				<NuxtLink
					:to="localePath('/resume')"
					class="ms-1 hidden h-9 items-center gap-1.5 rounded-full bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex sm:px-4"
				>
					<Icon name="lucide:file-user" class="size-4" />
					<span class="hidden sm:inline">{{
						t("header.viewResume")
					}}</span>
				</NuxtLink>

				<div class="relative">
					<button
						type="button"
						class="inline-flex h-9 items-center gap-1 rounded-full border border-border bg-card px-3 text-xs font-semibold tracking-wide text-foreground uppercase transition-colors hover:bg-accent"
						:aria-label="t('header.language')"
						:title="t('header.language')"
						:aria-expanded="langOpen"
						@click="langOpen = !langOpen"
					>
						{{ locale }}
						<Icon
							name="lucide:chevron-down"
							class="size-3.5 text-muted-foreground transition-transform"
							:class="{ 'rotate-180': langOpen }"
						/>
					</button>
					<div
						v-if="langOpen"
						class="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-border bg-popover shadow-lg"
					>
						<button
							v-for="l in locales"
							:key="l.code"
							type="button"
							class="flex w-full items-center gap-2.5 px-3 py-2.5 text-sm transition-colors hover:bg-accent"
							:class="
								l.code === locale
									? 'bg-accent/60 font-medium text-foreground'
									: 'text-popover-foreground'
							"
							@click="selectLocale(l.code)"
						>
							<span class="flex-1 text-start">{{ l.name }}</span>
							<span
								class="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase"
								>{{ l.code }}</span
							>
							<Icon
								v-if="l.code === locale"
								name="lucide:check"
								class="size-4 text-primary"
							/>
						</button>
					</div>
				</div>

				<button
					type="button"
					:class="[iconBtnClass, 'xl:hidden']"
					:aria-label="
						mobileOpen
							? t('header.closeMenu')
							: t('header.openMenu')
					"
					:aria-expanded="mobileOpen"
					@click="mobileOpen = !mobileOpen"
				>
					<Icon
						:name="mobileOpen ? 'lucide:x' : 'lucide:menu'"
						class="size-4"
					/>
				</button>
			</div>
		</div>

		<nav
			v-if="mobileOpen"
			:aria-label="t('header.navigation')"
			class="border-t border-border lg:hidden"
		>
			<NuxtLink
				v-for="item in navItems"
				:key="item.to"
				:to="localePath(item.to)"
				:aria-current="isActive(item.to) ? 'page' : undefined"
				class="block px-6 py-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
				:class="{
					'bg-accent font-medium text-foreground': isActive(item.to),
				}"
				@click="mobileOpen = false"
			>
				{{ item.label }}
			</NuxtLink>
		</nav>
	</header>
</template>
