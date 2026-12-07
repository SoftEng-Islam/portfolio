<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
const siteConfig = useSiteConfig();

const initials = computed(() => {
	const parts = siteConfig.name?.trim().split(/\s+/) ?? [];
	return parts.slice(0, 2).map((p) => p[0]).join("").toUpperCase() || "•";
});
</script>

<template>
	<section class="home-hero px-6 py-20">
		<div class="mx-auto max-w-7xl">
			<RevealOnScroll>
				<div class="home-hero__grid">
					<div class="home-hero__copy">
						<p class="home-eyebrow">
							<span class="home-status-dot" aria-hidden="true" />
							{{ t("hero.greeting") }}
						</p>
						<h1>
							<span class="home-hero__name">{{ siteConfig.name }}</span>
							<span class="home-hero__role">{{ t("hero.role") }}</span>
						</h1>
						<p class="home-hero__intro">
							{{ t("home.whoami.intro") }}
						</p>
						<div class="home-hero__actions">
							<NuxtLink
								:to="localePath('/projects')"
								class="home-button home-button--primary"
							>
								{{ t("home.resume.viewProjects") }}
								<Icon name="lucide:arrow-up-right" class="size-4" aria-hidden="true" />
							</NuxtLink>
							<NuxtLink
								:to="localePath('/contact')"
								class="home-button home-button--secondary"
							>
								{{ t("hero.cta") }}
							</NuxtLink>
						</div>
						<ul class="home-hero__stack" :aria-label="t('about.facts.focusLabel')">
							<li>Vue</li>
							<li>Nuxt</li>
							<li>TypeScript</li>
							<li>Figma</li>
						</ul>
					</div>

					<aside class="home-hero__visual" :aria-label="t('about.facts.title')">
						<div class="home-hero__orbit home-hero__orbit--outer" aria-hidden="true" />
						<div class="home-hero__orbit home-hero__orbit--inner" aria-hidden="true" />
						<div class="home-profile-card">
							<div class="home-profile-card__top">
								<span class="home-profile-card__label">{{ t("about.facts.title") }}</span>
								<span class="home-profile-card__status">
									<span class="home-status-dot" aria-hidden="true" />
									{{ t("about.facts.availability") }}
								</span>
							</div>
							<div class="home-profile-card__identity">
								<div class="home-profile-card__avatar" aria-hidden="true">
									{{ initials }}
								</div>
								<div>
									<p class="home-profile-card__name">{{ siteConfig.name }}</p>
									<p class="home-profile-card__role">{{ t("hero.role") }}</p>
								</div>
							</div>
							<dl class="home-profile-card__facts">
								<div>
									<dt>{{ t("about.facts.locationLabel") }}</dt>
									<dd>{{ t("about.facts.location") }}</dd>
								</div>
								<div>
									<dt>{{ t("about.facts.experienceLabel") }}</dt>
									<dd>{{ t("about.facts.experience") }}</dd>
								</div>
								<div>
									<dt>{{ t("about.facts.focusLabel") }}</dt>
									<dd>{{ t("about.facts.focus") }}</dd>
								</div>
							</dl>
							<div class="home-profile-card__footer">
								<Icon
									name="lucide:sparkles"
									class="home-profile-card__spark size-4"
									aria-hidden="true"
								/>
								<span>{{ t("home.whoami.title") }}</span>
							</div>
						</div>
					</aside>
				</div>
			</RevealOnScroll>
		</div>
	</section>
</template>
