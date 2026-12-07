<script setup lang="ts">
const { t, tm, rt } = useI18n();

const timelineItems = computed(
	() => tm("about.timeline.items") as { year: string; title: string; detail: string }[],
);
const principles = computed(() => tm("about.principles.items") as string[]);
const nowItems   = computed(() => tm("about.now.items") as string[]);
</script>

<template>
	<div class="flex flex-col gap-16">

		<!-- Story -->
		<RevealOnScroll>
			<section aria-labelledby="about-story">
				<h2
					id="about-story"
					class="text-xl font-bold tracking-tight text-foreground"
				>
					{{ t("about.story.heading") }}
				</h2>
				<div class="mt-4 flex flex-col gap-5 leading-relaxed text-muted-foreground">
					<p>{{ t("about.story.p1") }}</p>
					<p>{{ t("about.story.p2") }}</p>
				</div>
			</section>
		</RevealOnScroll>

		<!-- Timeline -->
		<RevealOnScroll>
			<section aria-labelledby="about-timeline">
				<h2
					id="about-timeline"
					class="text-xl font-bold tracking-tight text-foreground"
				>
					{{ t("about.timeline.heading") }}
				</h2>
				<ol class="mt-6 border-s-2 border-border ps-6 flex flex-col gap-8">
					<li
						v-for="(item, i) in timelineItems"
						:key="i"
						class="relative"
					>
						<!-- dot -->
						<span
							class="absolute -start-[1.65rem] top-[0.35rem] flex size-5 items-center justify-center rounded-full bg-primary/15 ring-2 ring-primary/30"
							aria-hidden="true"
						>
							<span class="size-2 rounded-full bg-primary" />
						</span>

						<RevealOnScroll>
							<span class="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
								{{ rt(item.year) }}
							</span>
							<p class="mt-1.5 font-semibold text-foreground">
								{{ rt(item.title) }}
							</p>
							<p class="mt-1 text-sm leading-relaxed text-muted-foreground">
								{{ rt(item.detail) }}
							</p>
						</RevealOnScroll>
					</li>
				</ol>
			</section>
		</RevealOnScroll>

		<!-- Principles -->
		<RevealOnScroll>
			<section aria-labelledby="about-principles">
				<h2
					id="about-principles"
					class="text-xl font-bold tracking-tight text-foreground"
				>
					{{ t("about.principles.heading") }}
				</h2>
				<ol class="mt-5 flex flex-col gap-3 ps-0">
					<li
						v-for="(item, i) in principles"
						:key="i"
						class="flex gap-3 text-sm leading-relaxed text-muted-foreground"
					>
						<span
							class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary"
							aria-hidden="true"
						>{{ i + 1 }}</span>
						<span>{{ rt(item) }}</span>
					</li>
				</ol>
			</section>
		</RevealOnScroll>

		<!-- Now -->
		<RevealOnScroll>
			<section aria-labelledby="about-now" class="rounded-2xl border bg-muted/40 p-6">
				<h2
					id="about-now"
					class="text-xl font-bold tracking-tight text-foreground"
				>
					{{ t("about.now.heading") }}
				</h2>
				<ul class="mt-4 flex flex-col gap-2.5">
					<li
						v-for="(item, i) in nowItems"
						:key="i"
						class="flex items-start gap-2.5 text-sm text-muted-foreground"
					>
						<Icon
							name="lucide:arrow-right"
							class="mt-0.5 size-4 shrink-0 text-primary rtl:rotate-180"
							aria-hidden="true"
						/>
						<span>{{ rt(item) }}</span>
					</li>
				</ul>
			</section>
		</RevealOnScroll>

	</div>
</template>
