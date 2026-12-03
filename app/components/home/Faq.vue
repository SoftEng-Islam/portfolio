<script setup lang="ts">
import type { TiltTone } from "~/lib/tilt-tone";

const { t, tm, rt } = useI18n();

const tones: TiltTone[] = ["mint", "violet", "ocean", "solar", "prism"];

const items = computed(() => tm("home.faq.items") as { q: string; a: string }[]);
</script>

<template>
	<section class="border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<h2 class="text-2xl font-bold tracking-tight">
				{{ t("home.faq.title") }}
			</h2>
			<p class="mt-2 text-muted-foreground">
				{{ t("home.faq.subtitle") }}
			</p>
			<div class="mt-8 grid gap-6 sm:grid-cols-2">
				<RevealOnScroll
					v-for="(item, i) in items"
					:key="i"
					class="h-full"
				>
					<TiltCard :tone="tones[i % tones.length]">
						<h3 class="df-title">{{ rt(item.q) }}</h3>
						<p class="df-text">{{ rt(item.a) }}</p>
					</TiltCard>
				</RevealOnScroll>
			</div>
		</div>
	</section>
</template>
