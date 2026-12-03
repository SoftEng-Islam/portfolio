<script setup lang="ts">
const { t, tm, rt } = useI18n();

const stats = computed(
	() => tm("home.overview.stats") as { value: string; label: string }[],
);
</script>

<template>
	<section class="border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<h2 class="text-2xl font-bold tracking-tight">
				{{ t("home.overview.title") }}
			</h2>
			<div class="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
				<RevealOnScroll
					v-for="(stat, i) in stats"
					:key="i"
					class="h-full"
				>
				<div
					class="h-full rounded-2xl border bg-card p-6 text-center"
				>
					<p class="text-4xl font-bold text-primary">{{ rt(stat.value) }}</p>
					<p class="mt-2 text-sm text-muted-foreground">
						{{ rt(stat.label) }}
					</p>
				</div>
				</RevealOnScroll>
			</div>
		</div>
	</section>
</template>
