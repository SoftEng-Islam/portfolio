<script setup lang="ts">
const { t, locale } = useI18n();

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

const { data: timeline } = await useAsyncData(
	"home-timeline",
	async () => {
		const items = await queryCollection("timeline").all();
		return items
			.map((item) => ({
				year: item.year,
				title: localized(item.title),
				text: localized(item.text),
			}))
			.filter((item) => item.title)
			.sort((a, b) => b.year.localeCompare(a.year));
	},
	{ watch: [locale] },
);
</script>

<template>
	<section class="border-t border-border/60 px-6 py-16">
		<RevealOnScroll>
			<div class="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
				<div>
					<h2 class="text-2xl font-bold tracking-tight">
						{{ t("home.about.title") }}
					</h2>
					<p class="mt-4 leading-relaxed text-muted-foreground">
						{{ t("home.about.bio") }}
					</p>
				</div>
				<div v-if="timeline?.length">
					<h3 class="font-semibold text-muted-foreground">
						{{ t("home.about.timelineTitle") }}
					</h3>
					<ol class="mt-4 space-y-5 border-s-2 border-border ps-5">
						<li v-for="item in timeline" :key="item.year">
							<span
								class="ms-[-1.6rem] inline-block rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground"
							>
								{{ item.year }}
							</span>
							<p class="mt-1 font-medium">{{ item.title }}</p>
							<p
								v-if="item.text"
								class="text-sm text-muted-foreground"
							>
								{{ item.text }}
							</p>
						</li>
					</ol>
				</div>
			</div>
		</RevealOnScroll>
	</section>
</template>
