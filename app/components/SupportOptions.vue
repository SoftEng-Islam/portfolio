<script setup lang="ts">
import { Badge } from "~/components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "~/components/ui/card";

withDefaults(defineProps<{ compact?: boolean }>(), { compact: false });

const { t } = useI18n();
const config = useRuntimeConfig();

function getHttpsUrl(value: string | undefined): string | undefined {
	if (!value?.trim()) return undefined;

	try {
		const url = new URL(value);
		return url.protocol === "https:" ? url.href : undefined;
	} catch (error) {
		if (error instanceof TypeError) return undefined;
		throw error;
	}
}

const methods = computed(() => [
	{
		id: "instapay",
		title: t("support.methods.instapay.title"),
		description: t("support.methods.instapay.description"),
		icon: "lucide:smartphone",
		url: getHttpsUrl(config.public.support.instapayUrl),
	},
	{
		id: "card",
		title: t("support.methods.card.title"),
		description: t("support.methods.card.description"),
		icon: "lucide:credit-card",
		url: getHttpsUrl(config.public.support.cardCheckoutUrl),
	},
	{
		id: "buyMeACoffee",
		title: t("support.methods.buyMeACoffee.title"),
		description: t("support.methods.buyMeACoffee.description"),
		icon: "lucide:coffee",
		url: getHttpsUrl(config.public.support.buyMeACoffeeUrl),
	},
	{
		id: "koFi",
		title: t("support.methods.koFi.title"),
		description: t("support.methods.koFi.description"),
		icon: "lucide:heart",
		url: getHttpsUrl(config.public.support.koFiUrl),
	},
	{
		id: "githubSponsors",
		title: t("support.methods.githubSponsors.title"),
		description: t("support.methods.githubSponsors.description"),
		icon: "lucide:github",
		url: getHttpsUrl(config.public.support.githubSponsorsUrl),
	},
	{
		id: "patreon",
		title: t("support.methods.patreon.title"),
		description: t("support.methods.patreon.description"),
		icon: "lucide:users",
		url: getHttpsUrl(config.public.support.patreonUrl),
	},
]);
</script>

<template>
	<section
		class="home-support-section border-t border-border/60 px-6"
		:class="
			compact
				? 'home-support-section--compact py-12 sm:py-16'
				: 'py-16 sm:py-20'
		"
		aria-labelledby="support-options-title"
	>
		<div class="mx-auto max-w-5xl">
			<RevealOnScroll>
				<header class="mx-auto mb-8 max-w-2xl text-center">
					<p
						class="text-sm font-semibold tracking-[0.16em] text-primary uppercase"
					>
						<span
							v-if="compact"
							class="home-support-heading__index"
							aria-hidden="true"
						>
							06 / 10
						</span>
						{{ t("support.eyebrow") }}
					</p>
					<h2
						id="support-options-title"
						class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
					>
						{{
							compact
								? t("support.homeTitle")
								: t("support.title")
						}}
					</h2>
					<p class="mt-4 leading-relaxed text-muted-foreground">
						{{ t("support.description") }}
					</p>
				</header>

				<div class="home-support-grid grid gap-4 sm:grid-cols-2">
					<Card
						v-for="(method, index) in methods"
						:key="method.id"
						class="home-support-card h-full border-border/70 bg-card/80"
						:style="{ '--support-order': index }"
					>
						<CardHeader>
							<div
								class="mb-2 grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary"
								aria-hidden="true"
							>
								<Icon :name="method.icon" class="size-5" />
							</div>
							<CardTitle>{{ method.title }}</CardTitle>
							<CardDescription>
								{{ method.description }}
							</CardDescription>
						</CardHeader>
						<CardContent>
							<Badge v-if="!method.url" variant="outline">
								{{ t("support.notActive") }}
							</Badge>
							<p v-else class="text-sm text-muted-foreground">
								{{ t("support.secureRedirect") }}
							</p>
						</CardContent>
						<CardFooter>
							<a
								v-if="method.url"
								:href="method.url"
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
							>
								{{ t("support.continue") }}
								<Icon
									name="lucide:arrow-up-right"
									class="size-4"
									aria-hidden="true"
								/>
							</a>
							<p v-else class="text-sm text-muted-foreground">
								{{ t("support.setupHint") }}
							</p>
						</CardFooter>
					</Card>
				</div>

				<p
					class="mt-6 text-center text-xs leading-relaxed text-muted-foreground"
				>
					{{ t("support.privacyNote") }}
				</p>
			</RevealOnScroll>
		</div>
	</section>
</template>
