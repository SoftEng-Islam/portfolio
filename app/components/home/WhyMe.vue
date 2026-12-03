<script setup lang="ts">
const items = [
	{
		icon: "lucide:zap",
		title: "I ship fast — without cutting corners",
		description:
			"Most projects go from first call to production in 2–6 weeks. I work in focused sprints with clear milestones, so you get a working product early, not a promise.",
	},
	{
		icon: "lucide:pen-tool",
		title: "Design-first, pixel-perfect",
		description:
			"Every project starts in Figma. I don't bolt UI onto a backend — I craft interfaces that look intentional on every screen size and device.",
	},
	{
		icon: "lucide:layers",
		title: "Clean code you'll actually own",
		description:
			"Vue 3, Nuxt & TypeScript, written to be maintained — not just demoed. Documented, tested, and structured so any developer can pick it up.",
	},
	{
		icon: "lucide:message-square",
		title: "Zero communication surprises",
		description:
			"Weekly progress updates, async-friendly replies within 24h, and honest feedback at every stage. You'll always know exactly where things stand.",
	},
	{
		icon: "lucide:shield-check",
		title: "Built to last, not just to launch",
		description:
			"Performance budgets, SEO, accessibility and security are part of the build — not bolt-ons at the end. Your site stays fast and ranking well after handover.",
	},
	{
		icon: "lucide:handshake",
		title: "I treat your budget like my own",
		description:
			"Fixed scope, transparent pricing, no surprise invoices. If something changes, you approve it first — trust is the whole point of working with me.",
	},
];
</script>

<template>
	<section class="border-t border-border/60 px-6 py-16">
		<div class="mx-auto max-w-5xl">
			<div class="flex flex-col gap-2">
				<span class="df-gradient-text text-sm font-semibold tracking-wide uppercase">
					Why me
				</span>
				<h2 class="text-2xl font-bold tracking-tight">
					Hire me and you'll never wonder what I'm doing
				</h2>
			</div>
			<div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				<RevealOnScroll
					v-for="item in items"
					:key="item.title"
					class="h-full"
				>
					<TiltCard>
						<span class="df-icon-chip" aria-hidden="true">
							<Icon :name="item.icon" class="size-5" />
						</span>
						<span class="df-title">{{ item.title }}</span>
						<span class="df-text">{{ item.description }}</span>
					</TiltCard>
				</RevealOnScroll>
			</div>
		</div>
	</section>
</template>
