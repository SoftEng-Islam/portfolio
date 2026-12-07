<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
	<section class="home-resume-section border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<RevealOnScroll>
				<div class="home-resume-card">
					<div class="home-resume-card__document" aria-hidden="true">
						<Icon name="lucide:file-user" class="size-7" />
						<span>CV / PDF</span>
					</div>
					<div class="home-resume-card__copy">
						<p class="home-resume-card__eyebrow">01 / 10</p>
						<h2>{{ t("home.resume.title") }}</h2>
						<p>{{ t("home.resume.description") }}</p>
					</div>
					<div class="home-resume-card__actions">
						<NuxtLink
							:to="localePath('/resume')"
							class="home-resume-card__download"
						>
							<Icon
								name="lucide:file-user"
								class="size-4"
								aria-hidden="true"
							/>
							{{ t("home.resume.viewResume") }}
						</NuxtLink>
						<NuxtLink
							:to="localePath('/projects')"
							class="home-resume-card__projects"
						>
							{{ t("home.resume.viewProjects") }}
							<Icon
								name="lucide:arrow-right"
								class="size-4 rtl:rotate-180"
								aria-hidden="true"
							/>
						</NuxtLink>
					</div>
				</div>
			</RevealOnScroll>
		</div>
	</section>
</template>
