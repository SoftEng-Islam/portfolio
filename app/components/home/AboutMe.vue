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
	<section class="home-about-section border-t border-border/60 px-6 py-16">
		<RevealOnScroll class="mx-auto w-full">
			<div class="home-about-layout mx-auto grid max-w-5xl">
				<aside class="home-about-art" aria-hidden="true">
					<div class="home-about-art__frame">
						<span
							class="home-about-art__orbit home-about-art__orbit--one"
						></span>
						<span
							class="home-about-art__orbit home-about-art__orbit--two"
						></span>
						<span
							class="home-about-art__cross home-about-art__cross--one"
						></span>
						<span
							class="home-about-art__cross home-about-art__cross--two"
						></span>
						<span class="home-about-art__monogram">IA</span>
						<span class="home-about-art__spark">
							<Icon name="lucide:sparkles" class="size-5" />
						</span>
						<span class="home-about-art__signature">IA / 01</span>
					</div>
				</aside>
				<div class="home-about-story">
					<p class="home-about-story__eyebrow">07 / 10</p>
					<h2>{{ t("home.about.title") }}</h2>
					<p class="home-about-story__copy">
						{{ t("home.about.bio") }}
					</p>
					<div v-if="timeline?.length" class="home-about-journey">
						<div class="home-about-journey__heading">
							<span
								class="home-about-journey__icon"
								aria-hidden="true"
							>
								<Icon name="lucide:route" class="size-4" />
							</span>
							<h3 class="home-about-journey__title">
								{{ t("home.about.timelineTitle") }}
							</h3>
							<span
								class="home-about-journey__rule"
								aria-hidden="true"
							></span>
						</div>
						<ol class="home-about-timeline">
							<li
								v-for="(item, index) in timeline"
								:key="item.year"
								class="home-about-timeline__item"
								:style="{ '--timeline-order': index }"
							>
								<time
									:datetime="item.year"
									class="home-about-timeline__year"
								>
									{{ item.year }}
								</time>
								<div class="home-about-timeline__body">
									<h4 class="home-about-timeline__heading">
										{{ item.title }}
									</h4>
									<p
										v-if="item.text"
										class="home-about-timeline__copy"
									>
										{{ item.text }}
									</p>
								</div>
								<Icon
									name="lucide:arrow-up-right"
									class="home-about-timeline__arrow size-4"
									aria-hidden="true"
								/>
							</li>
						</ol>
					</div>
				</div>
			</div>
		</RevealOnScroll>
	</section>
</template>
