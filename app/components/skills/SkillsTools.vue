<script setup lang="ts">
const { t } = useI18n();

// Daily tools — intentionally not from content collection (these are environment/workflow tools, not skills)
const tools = [
	{ name: "Neovim",    icon: "simple-icons:neovim" },
	{ name: "Zed",       icon: "simple-icons:zedindustries" },
	{ name: "Kitty",     icon: "simple-icons:kitty" },
	{ name: "Git",       icon: "simple-icons:git" },
	{ name: "GitHub",    icon: "simple-icons:github" },
	{ name: "pnpm",      icon: "simple-icons:pnpm" },
	{ name: "Nix",       icon: "simple-icons:nixos" },
	{ name: "devenv",    icon: "simple-icons:nixos" },
	{ name: "direnv",    icon: "material-symbols:terminal" },
	{ name: "Figma",     icon: "simple-icons:figma" },
	{ name: "Hyprland",  icon: "material-symbols:window" },
	{ name: "Cloudflare", icon: "simple-icons:cloudflare" },
	{ name: "Vercel",    icon: "simple-icons:vercel" },
	{ name: "Postman",   icon: "simple-icons:postman" },
];
</script>

<template>
	<div class="mt-16 border-t border-border/60 pt-10">
		<RevealOnScroll>
			<h2 class="mb-6 text-lg font-bold tracking-tight text-foreground">
				{{ t("skillsPage.tools.heading") }}
			</h2>
		</RevealOnScroll>

		<div class="overflow-hidden">
			<NuxtMarquee
				:pause-on-hover="true"
				:gradient="false"
				direction="left"
				class="[--duration:35s]"
			>
				<div
					v-for="tool in tools"
					:key="tool.name"
					class="mx-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground"
				>
					<Icon :name="tool.icon" class="size-4 shrink-0" aria-hidden="true" />
					{{ tool.name }}
				</div>
			</NuxtMarquee>
		</div>
	</div>
</template>
