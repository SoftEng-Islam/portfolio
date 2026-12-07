<script setup lang="ts">
const { t, tm, rt } = useI18n();

const stats = computed(
	() => tm("home.overview.stats") as { value: string; label: string }[],
);
</script>

<template>
	<section class="home-overview-section border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<header class="home-overview-heading">
				<p class="home-overview-heading__eyebrow">08 / 10</p>
				<h2>{{ t("home.overview.title") }}</h2>
			</header>
			<div class="home-overview-grid">
				<RevealOnScroll
					v-for="(stat, i) in stats"
					:key="i"
					class="home-stat-reveal"
					:style="{ '--stat-order': i }"
				>
					<article
						class="home-stat-card"
						:class="`home-stat-card--${i % 4}`"
					>
						<span class="home-stat-card__index" aria-hidden="true">
							{{ String(i + 1).padStart(2, "0") }}
						</span>
						<p class="home-stat-card__value">
							{{ rt(stat.value) }}
						</p>
						<p class="home-stat-card__label">
							{{ rt(stat.label) }}
						</p>
						<span
							class="home-stat-card__spark"
							aria-hidden="true"
						></span>
					</article>
				</RevealOnScroll>
			</div>
		</div>
	</section>
</template>
