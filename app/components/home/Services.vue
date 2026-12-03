<script setup lang="ts">
import type { TiltTone } from "~/lib/tilt-tone";

const { t, locale } = useI18n();

const tones: TiltTone[] = ["mint", "violet", "ocean", "solar"];

const localized = (value: unknown): string => {
	if (typeof value === "string") return value;
	if (value && typeof value === "object") {
		const record = value as Record<string, string>;
		return record[locale.value] ?? record.en ?? Object.values(record)[0] ?? "";
	}
	return "";
};

const orderOf = (item: { order?: number; stem?: string }): number => {
	if (typeof item.order === "number") return item.order;
	const prefix = parseInt(item.stem ?? "", 10);
	return Number.isNaN(prefix) ? 999 : prefix;
};

interface ServiceRaw {
	stem?: string;
	order?: number;
	title?: unknown;
	description?: unknown;
	tags?: string[];
}

const { data: services } = await useAsyncData("home-services", async () => {
	const items = (await queryCollection("services").all()) as unknown as ServiceRaw[];
	return items
		.map((item) => ({
			key: item.stem ?? String(orderOf(item)),
			order: orderOf(item),
			title: localized(item.title),
			description: localized(item.description),
			tags: item.tags ?? [],
		}))
		.filter((item) => item.title)
		.sort((a, b) => a.order - b.order);
}, { watch: [locale] });
</script>

<template>
	<section class="border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<h2 class="text-2xl font-bold tracking-tight">
				{{ t("home.services.title") }}
			</h2>
			<p class="mt-2 text-muted-foreground">
				{{ t("home.services.subtitle") }}
			</p>
			<div class="mt-8 grid gap-6 sm:grid-cols-2">
				<RevealOnScroll
					v-for="(service, i) in services"
					:key="service.key"
					class="h-full"
				>
					<TiltCard :tone="tones[i % tones.length]">
						<h3 class="df-title">{{ service.title }}</h3>
						<p v-if="service.description" class="df-text">
							{{ service.description }}
						</p>
						<ul v-if="service.tags.length" class="df-tags">
							<li
								v-for="tag in service.tags"
								:key="tag"
								class="df-tag"
							>
								{{ tag }}
							</li>
						</ul>
					</TiltCard>
				</RevealOnScroll>
			</div>
		</div>
	</section>
</template>
