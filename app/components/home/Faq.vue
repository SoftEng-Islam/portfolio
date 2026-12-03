<script setup lang="ts">
const { t, tm } = useI18n()

const items = computed(() => tm("home.faq.items") as { q: string, a: string }[])
</script>

<template>
	<section class="border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-3xl">
			<RevealOnScroll>
				<div class="flex flex-col gap-2 mb-8">
					<span class="df-gradient-text text-sm font-semibold tracking-wide uppercase">
						{{ t("home.faq.title") }}
					</span>
					<p class="text-sm text-muted-foreground">
						{{ t("home.faq.subtitle") }}
					</p>
				</div>

				<TiltCard tone="ocean">
					<Accordion
						type="single"
						collapsible
						class="w-full"
					>
						<AccordionItem
							v-for="(item, i) in items"
							:key="i"
							:value="`item-${i}`"
							class="py-1"
						>
							<AccordionTrigger class="text-start text-(--df-title) hover:no-underline">
								<span class="text-base font-semibold leading-snug">
									{{ item.q }}
								</span>
							</AccordionTrigger>
							<AccordionContent class="text-(--df-body) leading-relaxed">
								{{ item.a }}
							</AccordionContent>
						</AccordionItem>
					</Accordion>
				</TiltCard>
			</RevealOnScroll>
		</div>
	</section>
</template>
