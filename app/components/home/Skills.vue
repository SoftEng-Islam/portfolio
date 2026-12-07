<script setup lang="ts">
const { t, locale } = useI18n();

const { data: groups } = await useAsyncData(
	"home-skills",
	async () => {
		const items = await queryCollection("skills").all();
		return items
			.map((group) => ({
				key: (group as { stem?: string }).stem ?? group.path,
				title:
					typeof group.title === "string"
						? group.title
						: ((group.title as Record<string, string>)?.[
								locale.value
							] ??
							(group.title as Record<string, string>)?.en ??
							""),
				items: group.items ?? [],
			}))
			.filter((group) => group.title)
			.sort((a, b) => (a.key ?? "").localeCompare(b.key ?? ""));
	},
	{ watch: [locale] },
);
</script>

<template>
	<section class="home-skills-section border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<header class="home-skills-heading">
				<div>
					<p class="home-skills-heading__eyebrow">04 / 10</p>
					<h2>{{ t("home.skills.title") }}</h2>
				</div>
				<p>{{ t("home.skills.subtitle") }}</p>
			</header>
			<div class="home-skills-grid">
				<RevealOnScroll
					v-for="(group, i) in groups"
					:key="group.key"
					class="home-skill-reveal"
					:style="{ '--reveal-order': i }"
				>
					<article
						class="home-skill-group"
						:class="`home-skill-group--${i % 4}`"
					>
						<div class="home-skill-group__heading">
							<span class="home-skill-group__index">
								{{ String(i + 1).padStart(2, "0") }}
							</span>
							<h3>{{ group.title }}</h3>
							<Icon
								name="lucide:arrow-up-right"
								class="home-skill-group__arrow size-4"
								aria-hidden="true"
							/>
						</div>
						<ul class="home-skill-pills">
							<li
								v-for="(item, itemIndex) in group.items"
								:key="item.name"
								class="home-skill-pill"
								:style="{ '--pill-order': itemIndex }"
							>
								<Icon
									v-if="item.icon"
									:name="item.icon"
									class="size-3.5"
									aria-hidden="true"
								/>
								{{ item.name }}
							</li>
						</ul>
					</article>
				</RevealOnScroll>
			</div>
		</div>
	</section>
</template>
