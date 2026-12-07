<script setup lang="ts">
const { t, tm, rt } = useI18n();

const items = computed(
	() => tm("home.faq.items") as { q: string; a: string }[],
);
</script>

<template>
	<section class="home-faq-section border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<header class="home-faq-heading">
				<p class="home-faq-heading__eyebrow">10 / 10</p>
				<h2>{{ t("home.faq.title") }}</h2>
				<p>{{ t("home.faq.subtitle") }}</p>
			</header>
			<div class="home-faq-list">
				<RevealOnScroll
					v-for="(item, i) in items"
					:key="i"
					class="home-faq-reveal"
					:style="{ '--faq-order': i }"
				>
					<article class="home-faq-item">
						<span class="home-faq-item__index" aria-hidden="true">
							{{ String(i + 1).padStart(2, "0") }}
						</span>
						<div>
							<h3>{{ rt(item.q) }}</h3>
							<p>{{ rt(item.a) }}</p>
						</div>
						<Icon
							name="lucide:message-circle-question"
							class="home-faq-item__plus size-5"
							aria-hidden="true"
						/>
					</article>
				</RevealOnScroll>
			</div>
		</div>
	</section>
</template>
