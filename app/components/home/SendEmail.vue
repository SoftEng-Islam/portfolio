<script setup lang="ts">
const { t } = useI18n();

const email = "softeng.islam@gmail.com";
</script>

<template>
	<section class="home-email-section border-t border-border/60 px-6 py-16">
		<RevealOnScroll class="mx-auto w-full">
			<div class="home-email-card">
				<span
					class="home-email-card__ring home-email-card__ring--one"
					aria-hidden="true"
				></span>
				<span
					class="home-email-card__ring home-email-card__ring--two"
					aria-hidden="true"
				></span>
				<div class="home-email-card__copy">
					<p class="home-email-card__eyebrow" aria-hidden="true">
						11 / 11
					</p>
					<h2>{{ t("home.email.title") }}</h2>
					<p class="home-email-card__description">
						{{ t("home.email.description") }}
					</p>
				</div>
				<a :href="`mailto:${email}`" class="home-email-card__link">
					<span class="home-email-card__icon" aria-hidden="true">
						<Icon name="lucide:mail" class="size-5" />
					</span>
					<span class="home-email-card__address">{{ email }}</span>
					<Icon
						name="lucide:arrow-up-right"
						class="home-email-card__link-arrow size-4"
						aria-hidden="true"
					/>
				</a>
			</div>
		</RevealOnScroll>
	</section>
</template>
