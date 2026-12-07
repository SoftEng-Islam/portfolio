<script setup lang="ts">
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

const { t } = useI18n();

const email = "softeng.islam@gmail.com";
const channels = [
	{
		label: "contact.channels.whatsapp",
		href: "https://wa.me/201014847334",
		icon: "simple-icons:whatsapp",
	},
	{
		label: "contact.channels.linkedin",
		href: "https://www.linkedin.com/in/softeng-islam/",
		icon: "simple-icons:linkedin",
	},
	{
		label: "contact.channels.github",
		href: "https://github.com/SoftEng-Islam",
		icon: "simple-icons:github",
	},
];
const steps = [
	{
		number: "01",
		title: "contact.process.stepOneTitle",
		description: "contact.process.stepOneDescription",
	},
	{
		number: "02",
		title: "contact.process.stepTwoTitle",
		description: "contact.process.stepTwoDescription",
	},
	{
		number: "03",
		title: "contact.process.stepThreeTitle",
		description: "contact.process.stepThreeDescription",
	},
];

useSeoMeta({
	title: () => t("contact.seoTitle"),
	description: () => t("contact.description"),
	ogTitle: () => t("contact.seoTitle"),
	ogDescription: () => t("contact.description"),
});
</script>

<template>
	<div class="contact-page">
		<div class="contact-page__inner mx-auto max-w-7xl px-5 sm:px-8">
			<RevealOnScroll>
				<header class="contact-hero">
					<div class="contact-hero__copy">
						<p class="contact-hero__eyebrow">
							<span aria-hidden="true"></span>
							{{ t("contact.eyebrow") }}
						</p>
						<h1 class="contact-hero__title df-gradient-text">
							{{ t("contact.title") }}
						</h1>
						<p class="contact-hero__description">
							{{ t("contact.description") }}
						</p>
					</div>
					<div class="contact-hero__visual" aria-hidden="true">
						<span
							class="contact-hero__ring contact-hero__ring--outer"
						></span>
						<span
							class="contact-hero__ring contact-hero__ring--inner"
						></span>
						<span class="contact-hero__monogram">IA</span>
						<span class="contact-hero__spark">
							<Icon name="lucide:sparkles" class="size-5" />
						</span>
					</div>
				</header>
			</RevealOnScroll>

			<section
				aria-labelledby="contact-options-heading"
				class="contact-layout"
			>
				<h2 id="contact-options-heading" class="sr-only">
					{{ t("contact.optionsTitle") }}
				</h2>
				<RevealOnScroll class="contact-layout__primary">
					<Card class="contact-mail-card">
						<span
							class="contact-mail-card__orb"
							aria-hidden="true"
						></span>
						<CardHeader class="contact-mail-card__header">
							<div class="contact-mail-card__topline">
								<span
									class="contact-mail-card__icon"
									aria-hidden="true"
								>
									<Icon name="lucide:mail" class="size-5" />
								</span>
								<span
									class="contact-mail-card__number"
									aria-hidden="true"
									>01</span
								>
							</div>
							<CardTitle class="contact-mail-card__title">
								{{ t("contact.emailTitle") }}
							</CardTitle>
							<CardDescription
								class="contact-mail-card__description"
							>
								{{ t("contact.emailDescription") }}
							</CardDescription>
						</CardHeader>
						<CardContent class="contact-mail-card__content">
							<p class="contact-mail-card__label">
								{{ t("contact.emailCta") }}
							</p>
							<Button
								as-child
								variant="secondary"
								size="lg"
								class="contact-mail-card__button"
							>
								<a :href="`mailto:${email}`">
									<span>{{ email }}</span>
									<Icon
										name="lucide:arrow-up-right"
										data-icon="inline-end"
										aria-hidden="true"
									/>
								</a>
							</Button>
						</CardContent>
						<CardFooter class="contact-mail-card__footer">
							<div class="contact-mail-card__footer-copy">
								<h3>{{ t("contact.channelsTitle") }}</h3>
								<p>{{ t("contact.channelsDescription") }}</p>
							</div>
							<div class="contact-socials">
								<a
									v-for="channel in channels"
									:key="channel.href"
									:href="channel.href"
									:aria-label="t(channel.label)"
									:title="t(channel.label)"
									target="_blank"
									rel="noopener noreferrer"
									class="contact-social-link"
								>
									<Icon
										:name="channel.icon"
										class="size-4"
										aria-hidden="true"
									/>
								</a>
							</div>
						</CardFooter>
					</Card>
				</RevealOnScroll>

				<RevealOnScroll class="contact-layout__secondary">
					<Card class="contact-guide-card">
						<CardHeader class="contact-guide-card__header">
							<span class="contact-guide-card__index">
								<Icon
									name="lucide:scan-line"
									class="size-4"
									aria-hidden="true"
								/>
								02 / {{ t("contact.brief.title") }}
							</span>
							<CardTitle class="contact-guide-card__title">
								{{ t("contact.brief.description") }}
							</CardTitle>
						</CardHeader>
						<CardContent class="contact-guide-card__content">
							<ul class="contact-brief-list">
								<li
									v-for="(key, index) in [
										'idea',
										'audience',
										'details',
									]"
									:key="key"
								>
									<span aria-hidden="true">
										{{ String(index + 1).padStart(2, "0") }}
									</span>
									{{ t(`contact.brief.${key}`) }}
								</li>
							</ul>

							<div class="contact-process">
								<h4 class="contact-process__title">
									{{ t("contact.process.title") }}
								</h4>
								<ol class="contact-process__list">
									<li
										v-for="step in steps"
										:key="step.number"
									>
										<span
											class="contact-process__number"
											aria-hidden="true"
										>
											{{ step.number }}
										</span>
										<div>
											<h5>{{ t(step.title) }}</h5>
											<p>{{ t(step.description) }}</p>
										</div>
									</li>
								</ol>
								<p class="contact-guide-card__note">
									<Icon
										name="lucide:message-circle"
										class="size-4 shrink-0"
										aria-hidden="true"
									/>
									{{ t("contact.closingNote") }}
								</p>
							</div>
						</CardContent>
					</Card>
				</RevealOnScroll>
			</section>
		</div>
	</div>
</template>

<style scoped>
.contact-page {
	position: relative;
	isolation: isolate;
	overflow: hidden;
	padding-block: clamp(3rem, 7vw, 6.5rem);
}

.contact-page::before,
.contact-page::after {
	position: absolute;
	z-index: -1;
	pointer-events: none;
	content: "";
}

.contact-page::before {
	inset-block-start: -24rem;
	inset-inline-end: -12rem;
	width: min(70vw, 58rem);
	aspect-ratio: 1;
	border-radius: 50%;
	background: radial-gradient(
		circle,
		color-mix(in srgb, var(--primary) 12%, transparent),
		transparent 68%
	);
}

.contact-page::after {
	inset: 0;
	opacity: 0.24;
	background-image:
		linear-gradient(
			color-mix(in srgb, var(--border) 34%, transparent) 1px,
			transparent 1px
		),
		linear-gradient(
			90deg,
			color-mix(in srgb, var(--border) 34%, transparent) 1px,
			transparent 1px
		);
	background-position: center top;
	background-size: 4rem 4rem;
	mask-image: linear-gradient(to bottom, black, transparent 75%);
}

.contact-page__inner {
	position: relative;
}

.contact-hero {
	display: grid;
	align-items: center;
	gap: clamp(1.5rem, 5vw, 5rem);
	grid-template-columns: minmax(0, 1fr) 17rem;
}

.contact-hero__copy {
	max-width: 52rem;
}

.contact-hero__eyebrow,
.contact-guide-card__index {
	display: inline-flex;
	align-items: center;
	gap: 0.65rem;
	color: var(--primary);
	font-size: 0.72rem;
	font-weight: 750;
	letter-spacing: 0.14em;
	line-height: 1.5;
	text-transform: uppercase;
}

.contact-hero__eyebrow span {
	width: 0.55rem;
	aspect-ratio: 1;
	border-radius: 50%;
	background: var(--primary);
	box-shadow: 0 0 0 0.3rem color-mix(in srgb, var(--primary) 13%, transparent);
}

.contact-hero__title {
	max-width: 14ch;
	margin-top: 1.2rem;
	font-size: clamp(3.15rem, 7.3vw, 6.8rem);
	font-weight: 800;
	letter-spacing: -0.065em;
	line-height: 0.99;
}

.contact-hero__description {
	max-width: 43rem;
	margin-top: 1.5rem;
	color: var(--muted-foreground);
	font-size: clamp(1rem, 1.4vw, 1.18rem);
	line-height: 1.8;
}

.contact-hero__visual {
	position: relative;
	display: grid;
	min-height: 17rem;
	place-items: center;
}

.contact-hero__ring {
	position: absolute;
	width: 14rem;
	aspect-ratio: 1;
	border: 1px solid color-mix(in srgb, var(--primary) 30%, transparent);
	border-radius: 50%;
}

.contact-hero__ring--outer {
	transform: rotate(-24deg) scaleX(0.82);
}

.contact-hero__ring--inner {
	width: 11rem;
	border-style: dashed;
	opacity: 0.7;
	transform: rotate(28deg) scaleX(0.88);
}

.contact-hero__monogram {
	display: grid;
	width: 8rem;
	aspect-ratio: 1;
	place-items: center;
	border: 1px solid rgb(255 255 255 / 24%);
	border-radius: 2.4rem;
	background:
		radial-gradient(
			circle at 25% 15%,
			rgb(255 255 255 / 20%),
			transparent 55%
		),
		linear-gradient(
			145deg,
			color-mix(in srgb, var(--primary) 52%, #211827),
			color-mix(in srgb, var(--primary) 38%, #332442)
		);
	box-shadow: 0 1.5rem 3.5rem
		color-mix(in srgb, var(--primary) 24%, transparent);
	color: #fff;
	font-size: 3rem;
	font-weight: 800;
	letter-spacing: -0.1em;
	transform: rotate(-8deg);
	animation: contact-float 8s ease-in-out infinite;
}

.contact-hero__spark {
	position: absolute;
	inset-block-start: 2.4rem;
	inset-inline-end: 1.3rem;
	display: grid;
	width: 2.8rem;
	aspect-ratio: 1;
	place-items: center;
	border: 1px solid var(--border);
	border-radius: 1rem;
	background: var(--card);
	color: var(--primary);
	box-shadow: 0 0.8rem 2rem rgb(0 0 0 / 8%);
	transform: rotate(9deg);
}

.contact-layout {
	position: relative;
	display: grid;
	align-items: stretch;
	gap: clamp(1rem, 2.5vw, 2rem);
	grid-template-columns: minmax(0, 1.12fr) minmax(19rem, 0.88fr);
	margin-top: clamp(2.5rem, 5vw, 4.5rem);
}

.contact-layout > h2 {
	position: absolute;
}

.contact-layout__primary,
.contact-layout__secondary {
	min-width: 0;
}

.contact-mail-card {
	position: relative;
	isolation: isolate;
	display: flex;
	min-height: 100%;
	overflow: hidden;
	flex-direction: column;
	justify-content: space-between;
	gap: 2rem;
	border: 1px solid rgb(255 255 255 / 20%);
	border-radius: 1.8rem;
	padding-block: clamp(1.5rem, 3vw, 2.2rem);
	background:
		radial-gradient(
			ellipse at 90% 5%,
			rgb(255 255 255 / 14%),
			transparent 19rem
		),
		linear-gradient(
			135deg,
			color-mix(in srgb, var(--primary) 52%, #211827),
			color-mix(in srgb, var(--primary) 38%, #332442)
		);
	box-shadow: 0 1.4rem 3.5rem
		color-mix(in srgb, var(--primary) 18%, transparent);
	color: #fff;
}

.contact-mail-card__orb {
	position: absolute;
	z-index: -1;
	inset-block-start: -9rem;
	inset-inline-end: -7rem;
	width: 23rem;
	aspect-ratio: 1;
	border: 1px solid rgb(255 255 255 / 20%);
	border-radius: 50%;
	box-shadow:
		0 0 0 2.3rem rgb(255 255 255 / 3%),
		0 0 0 4.6rem rgb(255 255 255 / 2%);
	pointer-events: none;
}

.contact-mail-card__header,
.contact-mail-card__content,
.contact-mail-card__footer {
	position: relative;
	z-index: 1;
	padding-inline: clamp(1.5rem, 3vw, 2.25rem);
}

.contact-mail-card__header {
	gap: 1.2rem;
}

.contact-mail-card__topline {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 0.5rem;
}

.contact-mail-card__icon {
	display: grid;
	width: 3.1rem;
	aspect-ratio: 1;
	place-items: center;
	border: 1px solid rgb(255 255 255 / 22%);
	border-radius: 1.05rem;
	background: rgb(255 255 255 / 12%);
	color: #fff;
}

.contact-mail-card__number {
	color: rgb(255 255 255 / 54%);
	font-size: 0.78rem;
	font-weight: 700;
	letter-spacing: 0.15em;
}

.contact-mail-card__title {
	color: #fff;
	font-size: clamp(1.65rem, 3vw, 2.35rem);
	letter-spacing: -0.045em;
	line-height: 1.1;
}

.contact-mail-card__description {
	max-width: 31rem;
	color: rgb(255 255 255 / 76%);
	font-size: 0.95rem;
	line-height: 1.75;
}

.contact-mail-card__content {
	display: grid;
	gap: 0.7rem;
}

.contact-mail-card__label {
	color: rgb(255 255 255 / 70%);
	font-size: 0.75rem;
	font-weight: 650;
	letter-spacing: 0.04em;
}

.contact-mail-card__button {
	display: flex;
	width: 100%;
	min-height: 3.6rem;
	align-items: center;
	justify-content: space-between;
	gap: 0.75rem;
	border-radius: 1rem;
	padding-inline: 1.1rem;
	transition:
		transform 200ms ease,
		box-shadow 200ms ease;
}

.contact-mail-card__button > span {
	overflow-wrap: anywhere;
	text-align: start;
}

.contact-mail-card__footer {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 1.25rem;
	border-top: 1px solid rgb(255 255 255 / 18%);
	padding-top: 1.3rem;
}

.contact-mail-card__footer-copy h3 {
	color: #fff;
	font-size: 0.85rem;
	font-weight: 700;
}

.contact-mail-card__footer-copy p {
	margin-top: 0.25rem;
	color: rgb(255 255 255 / 68%);
	font-size: 0.75rem;
	line-height: 1.5;
}

.contact-socials {
	display: flex;
	flex: 0 0 auto;
	gap: 0.5rem;
}

.contact-social-link {
	display: grid;
	width: 2.5rem;
	aspect-ratio: 1;
	place-items: center;
	border: 1px solid rgb(255 255 255 / 22%);
	border-radius: 50%;
	background: rgb(255 255 255 / 9%);
	color: #fff;
	transition:
		transform 180ms ease,
		background-color 180ms ease,
		border-color 180ms ease;
}

.contact-guide-card {
	height: 100%;
	border-color: color-mix(in srgb, var(--border) 75%, var(--primary) 25%);
	border-radius: 1.8rem;
	background: linear-gradient(
		155deg,
		color-mix(in srgb, var(--card) 90%, var(--primary) 10%),
		var(--card) 44%
	);
	box-shadow: 0 1.2rem 3rem rgb(0 0 0 / 5%);
}

.contact-guide-card__header {
	gap: 0.9rem;
	padding-top: clamp(1.6rem, 3vw, 2.2rem);
}

.contact-guide-card__index {
	gap: 0.5rem;
	font-size: 0.65rem;
	letter-spacing: 0.1em;
}

.contact-guide-card__title {
	max-width: 23rem;
	font-size: clamp(1.4rem, 2vw, 1.8rem);
	letter-spacing: -0.035em;
	line-height: 1.2;
}

.contact-guide-card__content {
	padding-bottom: clamp(1.5rem, 3vw, 2.2rem);
}

.contact-brief-list {
	display: grid;
	gap: 0.65rem;
}

.contact-brief-list li {
	display: flex;
	align-items: flex-start;
	gap: 0.8rem;
	color: var(--muted-foreground);
	font-size: 0.84rem;
	line-height: 1.6;
}

.contact-brief-list li span {
	display: grid;
	width: 1.55rem;
	aspect-ratio: 1;
	flex: 0 0 auto;
	place-items: center;
	border: 1px solid color-mix(in srgb, var(--primary) 20%, var(--border));
	border-radius: 50%;
	color: var(--primary);
	font-size: 0.61rem;
	font-weight: 750;
}

.contact-process {
	margin-top: 1.6rem;
	border-top: 1px solid var(--border);
	padding-top: 1.35rem;
}

.contact-process__title {
	color: var(--foreground);
	font-size: 0.78rem;
	font-weight: 750;
	letter-spacing: 0.08em;
	text-transform: uppercase;
}

.contact-process__list {
	position: relative;
	display: grid;
	gap: 1.2rem;
	margin-top: 1.1rem;
}

.contact-process__list::before {
	position: absolute;
	inset-block: 1.3rem;
	inset-inline-start: 1.05rem;
	width: 1px;
	background: color-mix(in srgb, var(--primary) 28%, var(--border));
	content: "";
}

.contact-process__list li {
	position: relative;
	display: flex;
	align-items: flex-start;
	gap: 0.9rem;
}

.contact-process__number {
	position: relative;
	z-index: 1;
	display: grid;
	width: 2.15rem;
	aspect-ratio: 1;
	flex: 0 0 auto;
	place-items: center;
	border: 1px solid color-mix(in srgb, var(--primary) 30%, var(--border));
	border-radius: 50%;
	background: var(--card);
	color: var(--primary);
	font-size: 0.64rem;
	font-weight: 750;
}

.contact-process__list h5 {
	color: var(--foreground);
	font-size: 0.85rem;
	font-weight: 700;
	line-height: 1.5;
}

.contact-process__list p {
	margin-top: 0.2rem;
	color: var(--muted-foreground);
	font-size: 0.78rem;
	line-height: 1.6;
}

.contact-guide-card__note {
	display: flex;
	align-items: flex-start;
	gap: 0.6rem;
	margin-top: 1.4rem;
	border-radius: 0.9rem;
	padding: 0.8rem 0.9rem;
	background: color-mix(in srgb, var(--primary) 8%, var(--card));
	color: var(--muted-foreground);
	font-size: 0.76rem;
	line-height: 1.6;
}

.contact-guide-card__note :deep(svg) {
	margin-top: 0.1rem;
	color: var(--primary);
}

.contact-mail-card__button:hover,
.contact-social-link:hover {
	transform: translateY(-2px);
}

.contact-mail-card__button:hover {
	box-shadow: 0 0.8rem 1.8rem rgb(0 0 0 / 15%);
}

.contact-social-link:hover {
	border-color: rgb(255 255 255 / 55%);
	background: rgb(255 255 255 / 17%);
}

.contact-mail-card__button:focus-visible,
.contact-social-link:focus-visible {
	outline: 2px solid #fff;
	outline-offset: 3px;
}

:dir(rtl) .contact-hero__title {
	letter-spacing: 0;
	line-height: 1.2;
}

@keyframes contact-float {
	0%,
	100% {
		transform: translateY(0) rotate(-8deg);
	}

	50% {
		transform: translateY(-0.65rem) rotate(-5deg);
	}
}

@media (max-width: 900px) {
	.contact-hero {
		grid-template-columns: minmax(0, 1fr) 13rem;
	}

	.contact-hero__visual {
		min-height: 14rem;
	}

	.contact-layout {
		grid-template-columns: minmax(0, 1fr) minmax(17rem, 0.9fr);
	}
}

@media (max-width: 720px) {
	.contact-page {
		padding-block: 3.5rem 4rem;
	}

	.contact-hero {
		grid-template-columns: minmax(0, 1fr);
	}

	.contact-hero__visual {
		display: none;
	}

	.contact-hero__title {
		max-width: 12ch;
		font-size: clamp(3rem, 12vw, 4.5rem);
	}

	.contact-layout {
		grid-template-columns: minmax(0, 1fr);
		margin-top: 2.5rem;
	}

	.contact-mail-card {
		min-height: 0;
	}
}

@media (max-width: 420px) {
	.contact-page__inner {
		padding-inline: 1rem;
	}

	.contact-mail-card__footer {
		align-items: flex-start;
		flex-direction: column;
	}
}

@media (prefers-reduced-motion: reduce) {
	.contact-hero__monogram {
		animation: none;
	}

	.contact-mail-card__button,
	.contact-social-link {
		transition: none;
	}
}
</style>
