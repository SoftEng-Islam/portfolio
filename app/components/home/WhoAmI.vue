<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
const siteConfig = useSiteConfig();

const initials = computed(() => {
	const parts = siteConfig.name?.trim().split(/\s+/) ?? [];
	return parts.slice(0, 2).map((p) => p[0]).join("").toUpperCase() || "•";
});
</script>

<template>
	<section class="px-6 py-20">
		<div class="mx-auto max-w-5xl">
			<RevealOnScroll>
			<div
				class="flex flex-col items-center gap-8 rounded-3xl border bg-card p-10 text-center shadow-sm sm:flex-row sm:text-start"
			>
				<div
					class="grid size-28 shrink-0 place-items-center rounded-full bg-primary/15 text-3xl font-bold text-primary ring-4 ring-primary/20"
					aria-hidden="true"
				>
					{{ initials }}
				</div>
				<div class="min-w-0 flex-1">
					<p class="text-sm font-medium text-primary">
						{{ t("hero.greeting") }}
					</p>
					<h1 class="df-gradient-text mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
						{{ siteConfig.name }}
					</h1>
					<p class="mt-1 text-lg text-muted-foreground">
						{{ t("hero.role") }}
					</p>
					<p class="mt-4 max-w-xl text-muted-foreground">
						{{ t("home.whoami.intro") }}
					</p>
				</div>
				<div class="flex shrink-0 flex-col gap-3 sm:items-end">
					<NuxtLink
						:to="localePath('/projects')"
						class="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
					>
						{{ t("home.resume.viewProjects") }}
					</NuxtLink>
					<NuxtLink
						:to="localePath('/contact')"
						class="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-medium transition-colors hover:bg-accent"
					>
						{{ t("hero.cta") }}
					</NuxtLink>
				</div>
			</div>
			</RevealOnScroll>
		</div>
	</section>
</template>
