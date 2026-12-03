<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
	<section class="border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<RevealOnScroll>
			<div
				class="flex flex-col gap-6 rounded-3xl border bg-card p-8 sm:flex-row sm:items-center sm:justify-between"
			>
				<div>
					<h2 class="text-2xl font-bold tracking-tight">
						{{ t("home.resume.title") }}
					</h2>
					<p class="mt-2 max-w-lg text-muted-foreground">
						{{ t("home.resume.description") }}
					</p>
				</div>
				<div class="flex shrink-0 flex-wrap gap-3">
					<a
						href="/cv.pdf"
						download
						class="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
					>
						<Icon name="lucide:download" class="size-4" />
						{{ t("home.resume.download") }}
					</a>
					<NuxtLink
						:to="localePath('/projects')"
						class="inline-flex h-11 items-center rounded-full border border-border px-6 text-sm font-medium transition-colors hover:bg-accent"
					>
						{{ t("home.resume.viewProjects") }}
					</NuxtLink>
				</div>
			</div>
			</RevealOnScroll>
		</div>
	</section>
</template>
