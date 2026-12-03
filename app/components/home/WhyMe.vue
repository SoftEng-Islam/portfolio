<script setup lang="ts">
import type { TiltTone } from "~/lib/tilt-tone";

const { t, tm } = useI18n();

const items = computed(
	() => tm("home.why.items") as { icon: string; title: string; description: string }[],
);
const tones: TiltTone[] = ["mint", "violet", "solar"];
</script>

<template>
	<section class="border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<h2 class="text-2xl font-bold tracking-tight">
				{{ t("home.why.title") }}
			</h2>
			<div class="mt-8 grid gap-6 sm:grid-cols-3">
				<RevealOnScroll
					v-for="(item, i) in items"
					:key="item.title"
					class="h-full"
				>
					<TiltCard :tone="tones[i % tones.length]">
						<span class="df-icon-chip" aria-hidden="true">
							<Icon :name="item.icon" class="size-5" />
						</span>
						<span class="df-title">{{ item.title }}</span>
						<span class="df-text">{{ item.description }}</span>
					</TiltCard>
				</RevealOnScroll>
			</div>
		</div>
	</section>
</template>
