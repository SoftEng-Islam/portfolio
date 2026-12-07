<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
const siteConfig = useSiteConfig();

const year = new Date().getFullYear();

const socialLinks = [
	{
		label: "Twitter / X",
		href: "https://x.com/SoftEng_Islam",
		icon: "simple-icons:x",
	},
	{
		label: "Facebook",
		href: "https://www.facebook.com/SoftEng.Islam/",
		icon: "simple-icons:facebook",
	},
	{
		label: "CodePen",
		href: "https://codepen.io/SoftEng-Islam",
		icon: "simple-icons:codepen",
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/softeng-islam/",
		icon: "simple-icons:linkedin",
	},
	{
		label: "Reddit",
		href: "https://www.reddit.com/user/SoftEng_Islam/",
		icon: "simple-icons:reddit",
	},
	{
		label: "WhatsApp",
		href: "https://wa.me/201014847334",
		icon: "simple-icons:whatsapp",
	},
	{
		label: "Telegram",
		href: "https://t.me/softeng_islam",
		icon: "simple-icons:telegram",
	},
	{
		label: "GitHub",
		href: "https://github.com/SoftEng-Islam",
		icon: "simple-icons:github",
	},
];

const navItems = computed(() => [
	{ label: t("nav.home"), to: "/" },
	{ label: t("nav.about"), to: "/about" },
	{ label: t("nav.skills"), to: "/skills" },
	{ label: t("nav.projects"), to: "/projects" },
	{ label: t("nav.blog"), to: "/blog" },
	{ label: t("nav.resume"), to: "/resume" },
	{ label: t("nav.support"), to: "/support" },
	{ label: t("nav.contact"), to: "/contact" },
]);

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
</script>

<template>
	<footer class="border-t border-border bg-muted/40">
		<div class="mx-auto max-w-7xl px-4 py-12 sm:px-6">
			<div
				class="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]"
			>
				<div>
					<NuxtLink
						:to="localePath('/')"
						class="flex items-center gap-3"
					>
						<div
							class="grid size-10 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary ring-2 ring-primary/30"
							aria-hidden="true"
						>
							{{ initials }}
						</div>
						<div class="leading-tight">
							<p class="text-sm font-semibold text-foreground">
								{{ siteConfig.name }}
							</p>
							<p class="text-xs text-muted-foreground">
								{{ t("hero.role") }}
							</p>
						</div>
					</NuxtLink>
					<p
						class="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground"
					>
						{{ t("footer.tagline") }}
					</p>
					<nav class="mt-5" :aria-label="t('footer.socialLinks')">
						<h2
							class="text-xs font-semibold tracking-wide text-foreground"
						>
							{{ t("footer.socialLinks") }}
						</h2>
						<ul class="mt-3 grid w-fit grid-cols-4 gap-2">
							<li
								v-for="social in socialLinks"
								:key="social.href"
							>
								<a
									:href="social.href"
									:aria-label="social.label"
									:title="social.label"
									target="_blank"
									rel="noopener noreferrer"
									class="grid size-10 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
								>
									<Icon
										:name="social.icon"
										class="size-4"
										aria-hidden="true"
									/>
								</a>
							</li>
						</ul>
					</nav>
				</div>

				<nav :aria-label="t('footer.quickLinks')">
					<h2
						class="text-xs font-semibold tracking-wide text-foreground uppercase"
					>
						{{ t("footer.quickLinks") }}
					</h2>
					<ul class="mt-4 space-y-2.5">
						<li v-for="item in navItems" :key="item.to">
							<NuxtLink
								:to="localePath(item.to)"
								class="text-sm text-muted-foreground transition-colors hover:text-primary"
							>
								{{ item.label }}
							</NuxtLink>
						</li>
					</ul>
				</nav>

				<div>
					<h2
						class="text-xs font-semibold tracking-wide text-foreground uppercase"
					>
						{{ siteConfig.name }}
					</h2>
					<ul class="mt-4 space-y-2.5 text-sm text-muted-foreground">
						<li>{{ t("hero.role") }}</li>
						<li>
							{{ siteConfig.url?.replace(/^https?:\/\//, "") }}
						</li>
					</ul>
				</div>

				<div
					class="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5"
				>
					<p class="text-sm font-medium text-foreground">
						{{ t("footer.ctaTitle") }}
					</p>
					<NuxtLink
						:to="localePath('/contact')"
						class="inline-flex h-9 w-fit items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
					>
						{{ t("footer.ctaButton") }}
						<Icon
							name="lucide:arrow-right"
							class="size-4 rtl:-scale-x-100"
						/>
					</NuxtLink>
				</div>
			</div>

			<div
				class="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row"
			>
				<p class="text-xs text-muted-foreground">
					© {{ year }} {{ siteConfig.name }}.
					{{ t("footer.rights") }}
				</p>
				<NuxtLink
					:to="localePath('/')"
					class="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
				>
					{{ t("nav.home") }}
					<Icon name="lucide:arrow-up" class="size-3.5" />
				</NuxtLink>
			</div>
		</div>
	</footer>
</template>
