<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
	<section class="home-work-section border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<RevealOnScroll>
				<div class="home-work-card">
					<span
						class="home-work-card__orbit home-work-card__orbit--one"
						aria-hidden="true"
					></span>
					<span
						class="home-work-card__orbit home-work-card__orbit--two"
						aria-hidden="true"
					></span>
					<div class="home-work-card__content">
						<span class="home-work-card__mark" aria-hidden="true">
							<Icon name="lucide:sparkles" class="size-5" />
						</span>
						<p class="home-work-card__eyebrow" aria-hidden="true">
							05 / 10
						</p>
						<h2>{{ t("home.work.title") }}</h2>
						<p class="home-work-card__description">
							{{ t("home.work.description") }}
						</p>
						<NuxtLink
							:to="localePath('/contact')"
							class="home-work-card__button"
						>
							{{ t("home.work.cta") }}
							<Icon
								name="lucide:arrow-right"
								class="home-work-card__arrow size-4 rtl:rotate-180"
								aria-hidden="true"
							/>
						</NuxtLink>
					</div>
				</div>
			</RevealOnScroll>
		</div>
	</section>
</template>
