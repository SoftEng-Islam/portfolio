<script setup lang="ts">
const { t, locale } = useI18n();
const icons = [
	"lucide:code-2",
	"lucide:pen-tool",
	"lucide:compass",
	"lucide:wrench",
];

const localized = (value: unknown): string => {
	if (typeof value === "string") return value;
	if (value && typeof value === "object") {
		const record = value as Record<string, string>;
		return (
			record[locale.value] ?? record.en ?? Object.values(record)[0] ?? ""
		);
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

const { data: services } = await useAsyncData(
	"home-services",
	async () => {
		const items = (await queryCollection(
			"services",
		).all()) as unknown as ServiceRaw[];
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
	},
	{ watch: [locale] },
);
</script>

<template>
	<section class="home-services-section border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<header class="home-services-heading">
				<div>
					<p class="home-services-heading__eyebrow">03 / 10</p>
					<h2>{{ t("home.services.title") }}</h2>
				</div>
				<p>{{ t("home.services.subtitle") }}</p>
			</header>
			<div class="home-services-grid">
				<RevealOnScroll
					v-for="(service, i) in services"
					:key="service.key"
					class="home-service-reveal"
					:style="{ '--reveal-order': i }"
				>
					<article
						class="home-service-card"
						:class="`home-service-card--${i % 4}`"
					>
						<div class="home-service-card__top">
							<span class="home-service-card__index">
								{{ String(i + 1).padStart(2, "0") }}
							</span>
							<span
								class="home-service-card__icon"
								aria-hidden="true"
							>
								<Icon
									:name="icons[i % icons.length] ?? 'lucide:code-2'"
									class="size-5"
								/>
							</span>
						</div>
						<h3>{{ service.title }}</h3>
						<p v-if="service.description">
							{{ service.description }}
						</p>
						<ul
							v-if="service.tags.length"
							class="home-service-tags"
						>
							<li v-for="tag in service.tags" :key="tag">
								{{ tag }}
							</li>
						</ul>
						<span
							class="home-service-card__glow"
							aria-hidden="true"
						></span>
					</article>
				</RevealOnScroll>
			</div>
		</div>
	</section>
</template>
