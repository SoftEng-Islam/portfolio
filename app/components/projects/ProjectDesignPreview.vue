<script setup lang="ts">
import { projectDesignPreviews } from "~/data/projectDesignPreviews";

const props = defineProps<{ slug: string }>();
const { t } = useI18n();
const design = computed(() => projectDesignPreviews[props.slug]);
</script>

<template>
	<figure
		v-if="design"
		class="project-preview"
		:class="{ 'project-preview--dark': design.theme === 'dark' }"
		:style="{
			'--design-accent': design.accent,
			'--design-canvas': design.canvas,
		}"
	>
		<figcaption class="project-preview__caption">
			<div>
				<span class="project-preview__label">{{
					t("projects.previewLabel")
				}}</span>
				<span class="project-preview__category">{{
					design.category
				}}</span>
			</div>
			<span class="project-preview__brand">{{ design.brand }}</span>
		</figcaption>

		<div
			class="project-preview__stage"
			:class="`project-preview__stage--${design.layout}`"
			role="img"
			:aria-label="
				t('projects.previewAccessibleLabel', { name: design.brand })
			"
		>
			<div v-if="design.layout === 'mobile'" class="phone-pair">
				<div class="phone phone--secondary">
					<div class="phone__screen">
						<div class="phone__status">
							<span>9:41</span><span>••• ◖</span>
						</div>
						<div class="phone__appbar">
							<span class="phone__logo">{{
								design.brand.slice(0, 1)
							}}</span>
							<span>{{ design.brand }}</span>
							<span class="phone__avatar"></span>
						</div>
						<p class="phone__eyebrow">
							{{ design.searchPrompt }}
						</p>
						<div
							v-for="card in design.cards"
							:key="card.title"
							class="phone__list-card"
						>
							<span class="phone__list-icon"></span>
							<div>
								<strong>{{ card.title }}</strong>
								<span>{{ card.detail }}</span>
							</div>
							<small>{{ card.value }}</small>
						</div>
						<div class="phone__tabs">
							<span
								v-for="item in design.navigation"
								:key="item"
								>{{ item }}</span
							>
						</div>
					</div>
				</div>

				<div class="phone phone--primary">
					<div class="phone__screen">
						<div class="phone__status">
							<span>9:41</span><span>••• ◖</span>
						</div>
						<div class="phone__appbar">
							<span class="phone__logo">{{
								design.brand.slice(0, 1)
							}}</span>
							<span>{{ design.brand }}</span>
							<span class="phone__avatar"></span>
						</div>
						<p class="phone__eyebrow">{{ design.eyebrow }}</p>
						<h3>{{ design.headline }}</h3>
						<p class="phone__description">
							{{ design.description }}
						</p>
						<div class="phone__metric">
							<span>{{ design.metricLabel }}</span>
							<strong>{{ design.metricValue }}</strong>
							<div class="phone__chart">
								<i
									v-for="(bar, index) in design.chart"
									:key="index"
									:style="{ height: `${bar}%` }"
								></i>
							</div>
						</div>
						<div class="phone__actions">
							<span>{{ design.mainAction }}</span>
							<span>+</span>
						</div>
						<div class="phone__tabs">
							<span
								v-for="item in design.navigation"
								:key="item"
								>{{ item }}</span
							>
						</div>
					</div>
				</div>
			</div>

			<div v-else class="browser-frame">
				<div class="browser-chrome">
					<span class="browser-chrome__dots">
						<i></i><i></i><i></i>
					</span>
					<span class="browser-chrome__address">{{
						design.brand.toLowerCase().replaceAll(" ", "") +
						".studio"
					}}</span>
					<span class="browser-chrome__menu">•••</span>
				</div>

				<div
					class="website-screen"
					:class="`website-screen--${design.layout}`"
				>
					<nav class="website-nav">
						<span class="website-nav__mark">{{
							design.brand.slice(0, 1)
						}}</span>
						<strong>{{ design.brand }}</strong>
						<div class="website-nav__links">
							<span
								v-for="item in design.navigation"
								:key="item"
								>{{ item }}</span
							>
						</div>
						<span class="website-nav__action">{{
							design.secondaryAction
						}}</span>
					</nav>

					<template v-if="design.layout === 'editorial'">
						<div class="editorial-layout">
							<div class="editorial-copy">
								<p class="screen-eyebrow">
									{{ design.eyebrow }}
								</p>
								<h3>{{ design.headline }}</h3>
								<p class="screen-description">
									{{ design.description }}
								</p>
								<div class="screen-actions">
									<span class="screen-action--primary">{{
										design.mainAction
									}}</span>
									<span>{{ design.secondaryAction }}</span>
								</div>
								<div class="editorial-note">
									<span></span>{{ design.metricValue }}
								</div>
							</div>
							<div
								class="editorial-art"
								:class="`editorial-art--${design.visual}`"
							>
								<div class="editorial-art__shape"></div>
								<div class="editorial-art__card">
									<span>{{ design.cards[0]?.label }}</span>
									<strong>{{
										design.cards[0]?.title
									}}</strong>
									<small>{{ design.cards[0]?.detail }}</small>
								</div>
								<div class="editorial-art__stamp">
									{{ design.metricLabel }}
								</div>
							</div>
						</div>
						<div class="editorial-footer">
							<span>{{ design.cards[1]?.title }}</span>
							<span>{{ design.cards[1]?.detail }}</span>
							<span>01 — 03</span>
						</div>
					</template>

					<template v-else-if="design.layout === 'storefront'">
						<div class="store-intro">
							<div>
								<p class="screen-eyebrow">
									{{ design.eyebrow }}
								</p>
								<h3>{{ design.headline }}</h3>
								<p class="screen-description">
									{{ design.description }}
								</p>
							</div>
							<span class="screen-action--primary">{{
								design.mainAction
							}}</span>
						</div>
						<div class="store-toolbar">
							<span>{{ design.searchPrompt }}</span>
							<span
								>All items&nbsp; · &nbsp;Featured&nbsp; ·
								&nbsp;New</span
							>
						</div>
						<div class="store-grid">
							<article
								v-for="(card, index) in design.cards"
								:key="card.title"
								class="store-card"
							>
								<div
									class="store-card__art"
									:class="`store-card__art--${index + 1}`"
								>
									<span>{{ card.label }}</span>
									<i></i>
								</div>
								<p>{{ card.title }}</p>
								<div>
									<small>{{ card.detail }}</small>
									<strong>{{ card.value }}</strong>
								</div>
							</article>
						</div>
					</template>

					<template v-else-if="design.layout === 'dashboard'">
						<div class="dashboard-layout">
							<aside class="dashboard-sidebar">
								<span class="dashboard-sidebar__section"
									>WORKSPACE</span
								>
								<span
									v-for="(item, index) in design.navigation"
									:key="item"
									:class="{
										'dashboard-sidebar__active':
											index === 0,
									}"
								>
									<i></i>{{ item }}
								</span>
								<span class="dashboard-sidebar__section"
									>YOUR SPACE</span
								>
								<span><i></i>Settings</span>
							</aside>
							<div class="dashboard-main">
								<div class="dashboard-heading">
									<div>
										<p class="screen-eyebrow">
											{{ design.eyebrow }}
										</p>
										<h3>{{ design.headline }}</h3>
									</div>
									<span class="screen-action--primary">{{
										design.mainAction
									}}</span>
								</div>
								<div class="dashboard-stats">
									<div
										v-for="stat in design.stats"
										:key="stat.label"
									>
										<span>{{ stat.label }}</span>
										<strong>{{ stat.value }}</strong>
										<small>{{ stat.change }}</small>
									</div>
								</div>
								<div class="dashboard-panels">
									<div class="dashboard-chart">
										<div>
											<strong>{{
												design.metricValue
											}}</strong>
											<span>{{
												design.metricLabel
											}}</span>
										</div>
										<div class="dashboard-chart__bars">
											<i
												v-for="(
													bar, index
												) in design.chart"
												:key="index"
												:style="{ height: `${bar}%` }"
											></i>
										</div>
										<div class="dashboard-chart__days">
											<span>Mon</span><span>Tue</span
											><span>Wed</span><span>Thu</span
											><span>Fri</span><span>Sat</span
											><span>Sun</span>
										</div>
									</div>
									<div class="dashboard-activity">
										<strong>Recent activity</strong>
										<div
											v-for="card in design.cards"
											:key="card.title"
										>
											<i></i>
											<span>
												<b>{{ card.title }}</b>
												<small>{{ card.detail }}</small>
											</span>
											<small>{{ card.value }}</small>
										</div>
									</div>
								</div>
							</div>
						</div>
					</template>

					<template v-else>
						<div class="booking-heading">
							<p class="screen-eyebrow">{{ design.eyebrow }}</p>
							<h3>{{ design.headline }}</h3>
							<p class="screen-description">
								{{ design.description }}
							</p>
						</div>
						<div class="booking-search">
							<div>
								<small>{{ design.searchPrompt }}</small>
								<strong>{{ design.metricValue }}</strong>
							</div>
							<div>
								<small>When</small><strong>Choose dates</strong>
							</div>
							<div>
								<small>Details</small><strong>2 guests</strong>
							</div>
							<span class="screen-action--primary">{{
								design.mainAction
							}}</span>
						</div>
						<div class="booking-grid">
							<article
								v-for="(card, index) in design.cards"
								:key="card.title"
								class="booking-card"
							>
								<div
									class="booking-card__image"
									:class="`booking-card__image--${index + 1}`"
								>
									<span>{{ card.label }}</span>
									<i></i>
								</div>
								<div>
									<strong>{{ card.title }}</strong>
									<span>{{ card.detail }}</span>
									<small>{{ card.value }}</small>
								</div>
							</article>
						</div>
					</template>
				</div>
			</div>
		</div>

		<p class="project-preview__notice">
			{{ t("projects.previewNotice") }}
		</p>
	</figure>
</template>

<style scoped>
.project-preview {
	--design-paper: color-mix(in oklch, white 92%, var(--design-accent));
	--design-surface: color-mix(in oklch, white 82%, var(--design-canvas));
	--design-ink: #292a27;
	--design-muted: #77786f;
	--design-line: color-mix(in oklch, var(--design-ink) 12%, transparent);
	margin: 2rem 0 2.5rem;
	overflow: hidden;
	border: 1px solid
		color-mix(in oklch, var(--design-accent) 24%, var(--border));
	border-radius: 1.2rem;
	padding: clamp(0.85rem, 3vw, 1.4rem);
	background: var(--design-canvas);
	color: var(--design-ink);
}

.project-preview--dark {
	--design-paper: #1d2430;
	--design-surface: #252e3c;
	--design-ink: #eff2f5;
	--design-muted: #a4afbd;
	--design-line: rgb(255 255 255 / 12%);
}

.project-preview__caption,
.project-preview__caption > div {
	display: flex;
	align-items: center;
	gap: 0.6rem;
}

.project-preview__caption {
	justify-content: space-between;
	gap: 1rem;
	margin-block-end: 0.9rem;
	font-size: 0.7rem;
}

.project-preview__label {
	border: 1px solid color-mix(in oklch, var(--design-accent) 35%, transparent);
	border-radius: 999px;
	padding: 0.28rem 0.55rem;
	background: color-mix(in oklch, var(--design-accent) 12%, transparent);
	color: var(--design-accent);
	font-weight: 650;
}

.project-preview__category,
.project-preview__brand,
.project-preview__notice {
	color: var(--design-muted);
}

.project-preview__brand {
	font-weight: 600;
}

.project-preview__stage {
	display: grid;
	min-height: 23rem;
	place-items: center;
	overflow: hidden;
	border: 1px solid color-mix(in oklch, var(--design-ink) 7%, transparent);
	border-radius: 0.9rem;
	padding: clamp(0.65rem, 2.5vw, 1.2rem);
	background:
		radial-gradient(
			ellipse at 10% 12%,
			color-mix(in oklch, var(--design-accent) 13%, transparent),
			transparent 32%
		),
		color-mix(in oklch, var(--design-canvas) 75%, white);
}

.project-preview__stage--mobile {
	min-height: 27rem;
	background:
		radial-gradient(
			ellipse at 20% 75%,
			color-mix(in oklch, var(--design-accent) 15%, transparent),
			transparent 35%
		),
		color-mix(in oklch, var(--design-canvas) 78%, white);
}

.browser-frame {
	width: min(100%, 55rem);
	overflow: hidden;
	border: 1px solid color-mix(in oklch, var(--design-ink) 14%, transparent);
	border-radius: 0.8rem;
	background: var(--design-paper);
	box-shadow: 0 1.2rem 3rem rgb(0 0 0 / 0.14);
}

.browser-chrome {
	display: grid;
	height: 2rem;
	grid-template-columns: 3.5rem 1fr 3.5rem;
	align-items: center;
	gap: 0.5rem;
	border-block-end: 1px solid var(--design-line);
	padding-inline: 0.7rem;
	background: var(--design-surface);
	color: var(--design-muted);
	font-family: var(--font-mono);
	font-size: 0.55rem;
}

.browser-chrome__dots {
	display: flex;
	gap: 0.25rem;
}

.browser-chrome__dots i {
	width: 0.38rem;
	height: 0.38rem;
	border-radius: 50%;
	background: var(--design-accent);
	opacity: 0.55;
}

.browser-chrome__dots i:first-child {
	opacity: 0.9;
}

.browser-chrome__address {
	justify-self: center;
	border: 1px solid var(--design-line);
	border-radius: 999px;
	padding: 0.15rem 1.6rem;
}

.browser-chrome__menu {
	justify-self: end;
}

.website-screen {
	min-height: 20rem;
	padding: clamp(0.8rem, 2.5vw, 1.4rem);
	background: var(--design-paper);
	color: var(--design-ink);
	font-family: var(--font-sans);
}

.website-nav {
	display: flex;
	align-items: center;
	gap: 0.45rem;
	font-size: 0.58rem;
}

.website-nav__mark {
	display: grid;
	width: 1.35rem;
	height: 1.35rem;
	place-items: center;
	border-radius: 0.45rem;
	background: var(--design-accent);
	color: white;
	font-size: 0.65rem;
	font-weight: 700;
}

.website-nav__links {
	display: flex;
	gap: clamp(0.5rem, 2vw, 1.2rem);
	margin-inline: auto;
	color: var(--design-muted);
}

.website-nav__action,
.screen-action--primary {
	border-radius: 999px;
	padding: 0.45rem 0.7rem;
	background: var(--design-accent);
	color: white;
	font-size: 0.55rem;
	font-weight: 650;
}

.screen-eyebrow {
	margin: 0 0 0.55rem;
	color: var(--design-accent);
	font-family: var(--font-mono);
	font-size: 0.55rem;
	font-weight: 600;
	letter-spacing: 0.09em;
}

.editorial-layout {
	display: grid;
	grid-template-columns: 1fr 0.92fr;
	align-items: center;
	gap: 1.3rem;
	padding-block: 1.5rem 1.1rem;
}

.editorial-copy h3,
.store-intro h3,
.dashboard-heading h3,
.booking-heading h3 {
	max-width: 24rem;
	margin: 0;
	font-family: var(--font-heading);
	font-size: clamp(1.35rem, 3.6vw, 2.6rem);
	font-weight: 650;
	letter-spacing: -0.06em;
	line-height: 1.04;
}

.screen-description {
	max-width: 23rem;
	margin: 0.7rem 0 0;
	color: var(--design-muted);
	font-size: 0.67rem;
	line-height: 1.55;
}

.screen-actions {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 0.8rem;
	margin-block-start: 1rem;
	font-size: 0.55rem;
	font-weight: 600;
}

.editorial-note {
	display: flex;
	align-items: center;
	gap: 0.4rem;
	margin-block-start: 1.2rem;
	color: var(--design-muted);
	font-size: 0.55rem;
}

.editorial-note span {
	width: 0.38rem;
	height: 0.38rem;
	border-radius: 50%;
	background: var(--design-accent);
}

.editorial-art {
	position: relative;
	display: grid;
	min-height: 12.5rem;
	place-items: center;
	overflow: hidden;
	border-radius: 0.7rem;
	background:
		linear-gradient(145deg, transparent 30%, rgb(0 0 0 / 0.09)),
		color-mix(in oklch, var(--design-accent) 35%, var(--design-canvas));
}

.editorial-art::before,
.editorial-art::after {
	position: absolute;
	border: 1px solid color-mix(in oklch, var(--design-accent) 42%, white);
	border-radius: 50%;
	content: "";
}

.editorial-art::before {
	width: 13rem;
	aspect-ratio: 1;
	inset-block-start: -8rem;
	inset-inline-end: -4rem;
}

.editorial-art::after {
	width: 9rem;
	aspect-ratio: 1;
	inset-block-end: -6rem;
	inset-inline-start: -2rem;
}

.editorial-art__shape {
	position: absolute;
	width: 45%;
	aspect-ratio: 1;
	border: 1px solid rgb(255 255 255 / 65%);
	border-radius: 42% 58% 58% 42%;
	background:
		radial-gradient(
			circle at 38% 36%,
			color-mix(in oklch, white 55%, var(--design-accent)),
			transparent 58%
		),
		color-mix(in oklch, var(--design-accent) 58%, var(--design-canvas));
	box-shadow: 0 1rem 2rem rgb(0 0 0 / 0.12);
	transform: rotate(-12deg);
}

.editorial-art--food .editorial-art__shape {
	width: 48%;
	border: 0.55rem solid color-mix(in oklch, white 84%, var(--design-canvas));
	border-radius: 50%;
	background:
		radial-gradient(circle at 45% 45%, #e6a552 0 11%, transparent 12%),
		radial-gradient(circle at 65% 58%, #668b57 0 10%, transparent 11%),
		radial-gradient(circle at 34% 68%, #bc6246 0 9%, transparent 10%),
		color-mix(in oklch, var(--design-accent) 24%, var(--design-canvas));
}

.editorial-art--gallery .editorial-art__shape,
.editorial-art--moodboard .editorial-art__shape {
	width: 58%;
	border: 0;
	border-radius: 0.35rem;
	background:
		linear-gradient(155deg, transparent 45%, rgb(30 45 38 / 0.24)),
		linear-gradient(30deg, #c5a27e 0 28%, #eee0cc 29% 56%, #718273 57%);
	transform: rotate(4deg);
}

.editorial-art--portrait .editorial-art__shape {
	width: 37%;
	border: 0.55rem solid color-mix(in oklch, white 82%, var(--design-canvas));
	border-radius: 48% 48% 35% 35%;
	background:
		radial-gradient(ellipse at 50% 34%, #d7aa8b 0 19%, transparent 20%),
		radial-gradient(ellipse at 50% 112%, #56465f 0 42%, transparent 43%),
		#d6c3ca;
}

.editorial-art--studio .editorial-art__shape {
	width: 58%;
	border: 0;
	border-radius: 45% 45% 0.4rem 0.4rem;
	background:
		linear-gradient(
			90deg,
			transparent 48%,
			rgb(255 255 255 / 65%) 49% 53%,
			transparent 54%
		),
		linear-gradient(160deg, #ecdac5 0 45%, #a1a982 46% 72%, #d1a878 73%);
	transform: rotate(1deg);
}

.editorial-art__card {
	position: absolute;
	inset-inline-start: 0.8rem;
	inset-block-end: 0.8rem;
	display: flex;
	max-width: 9rem;
	flex-direction: column;
	gap: 0.18rem;
	border: 1px solid rgb(255 255 255 / 55%);
	border-radius: 0.45rem;
	padding: 0.5rem 0.6rem;
	background: color-mix(in oklch, var(--design-paper) 86%, transparent);
	box-shadow: 0 0.4rem 1.2rem rgb(0 0 0 / 0.08);
	backdrop-filter: blur(8px);
}

.editorial-art__card span,
.editorial-art__card small {
	color: var(--design-muted);
	font-size: 0.45rem;
}

.editorial-art__card strong {
	font-family: var(--font-heading);
	font-size: 0.65rem;
}

.editorial-art__stamp {
	position: absolute;
	inset-inline-end: 0.75rem;
	inset-block-start: 0.75rem;
	border: 1px solid rgb(255 255 255 / 60%);
	border-radius: 999px;
	padding: 0.28rem 0.45rem;
	color: var(--design-ink);
	font-family: var(--font-mono);
	font-size: 0.45rem;
}

.editorial-footer {
	display: flex;
	justify-content: space-between;
	gap: 0.6rem;
	border-block-start: 1px solid var(--design-line);
	padding-block-start: 0.65rem;
	color: var(--design-muted);
	font-size: 0.52rem;
}

.store-intro {
	display: flex;
	align-items: end;
	justify-content: space-between;
	gap: 1rem;
	padding-block: 1.2rem 0.8rem;
}

.store-intro h3 {
	font-size: clamp(1.2rem, 3vw, 2rem);
}

.store-toolbar {
	display: flex;
	justify-content: space-between;
	gap: 1rem;
	border-block: 1px solid var(--design-line);
	padding-block: 0.55rem;
	color: var(--design-muted);
	font-size: 0.52rem;
}

.store-grid {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 0.65rem;
	padding-block-start: 0.8rem;
}

.store-card {
	min-width: 0;
}

.store-card__art {
	position: relative;
	display: grid;
	height: clamp(5.5rem, 13vw, 8rem);
	place-items: center;
	overflow: hidden;
	border-radius: 0.45rem;
	background: color-mix(
		in oklch,
		var(--design-accent) 18%,
		var(--design-canvas)
	);
}

.store-card__art::before {
	width: 43%;
	aspect-ratio: 0.82;
	border: 1px solid color-mix(in oklch, var(--design-accent) 35%, white);
	border-radius: 0.45rem;
	background: linear-gradient(
		145deg,
		white,
		color-mix(in oklch, var(--design-accent) 26%, white)
	);
	box-shadow: 0 0.5rem 1rem rgb(0 0 0 / 0.12);
	content: "";
	transform: rotate(-7deg);
}

.store-card__art--2::before {
	width: 55%;
	aspect-ratio: 1.18;
	border-radius: 48% 48% 0.4rem 0.4rem;
	transform: rotate(4deg);
}

.store-card__art--3::before {
	width: 33%;
	aspect-ratio: 0.76;
	border-radius: 0.3rem;
	transform: rotate(8deg);
}

.store-card__art span {
	position: absolute;
	inset-block-start: 0.45rem;
	inset-inline-start: 0.45rem;
	color: var(--design-accent);
	font-family: var(--font-mono);
	font-size: 0.42rem;
}

.store-card p {
	margin: 0.45rem 0 0.2rem;
	font-family: var(--font-heading);
	font-size: 0.6rem;
	font-weight: 650;
}

.store-card > div:last-child {
	display: flex;
	justify-content: space-between;
	gap: 0.35rem;
	color: var(--design-muted);
	font-size: 0.43rem;
}

.store-card > div:last-child strong {
	color: var(--design-ink);
	font-size: 0.48rem;
}

.dashboard-layout {
	display: grid;
	min-height: 18rem;
	grid-template-columns: 7rem minmax(0, 1fr);
	gap: 0.8rem;
	padding-block-start: 0.8rem;
}

.dashboard-sidebar {
	display: flex;
	flex-direction: column;
	gap: 0.38rem;
	border-inline-end: 1px solid var(--design-line);
	padding-inline-end: 0.6rem;
	color: var(--design-muted);
	font-size: 0.5rem;
}

.dashboard-sidebar > span:not(.dashboard-sidebar__section) {
	display: flex;
	align-items: center;
	gap: 0.35rem;
	border-radius: 0.3rem;
	padding: 0.35rem;
}

.dashboard-sidebar i {
	width: 0.4rem;
	height: 0.4rem;
	border: 1px solid var(--design-accent);
	border-radius: 0.12rem;
}

.dashboard-sidebar__section {
	margin-block: 0.35rem 0.1rem;
	color: var(--design-muted);
	font-family: var(--font-mono);
	font-size: 0.42rem;
}

.dashboard-sidebar .dashboard-sidebar__active {
	background: color-mix(in oklch, var(--design-accent) 16%, transparent);
	color: var(--design-ink);
}

.dashboard-main {
	min-width: 0;
}

.dashboard-heading {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 0.6rem;
}

.dashboard-heading h3 {
	font-size: 1.2rem;
}

.dashboard-stats {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 0.4rem;
	margin-block: 0.7rem;
}

.dashboard-stats > div {
	display: flex;
	min-width: 0;
	flex-direction: column;
	gap: 0.18rem;
	border: 1px solid var(--design-line);
	border-radius: 0.4rem;
	padding: 0.42rem;
	background: var(--design-surface);
}

.dashboard-stats span,
.dashboard-stats small {
	overflow: hidden;
	color: var(--design-muted);
	font-size: 0.43rem;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.dashboard-stats strong {
	font-family: var(--font-heading);
	font-size: 0.8rem;
}

.dashboard-panels {
	display: grid;
	grid-template-columns: 1.15fr 0.85fr;
	gap: 0.45rem;
}

.dashboard-chart,
.dashboard-activity {
	min-width: 0;
	border: 1px solid var(--design-line);
	border-radius: 0.45rem;
	padding: 0.5rem;
	background: var(--design-surface);
}

.dashboard-chart > div:first-child {
	display: flex;
	flex-direction: column;
	gap: 0.1rem;
}

.dashboard-chart > div:first-child strong {
	font-size: 0.72rem;
}

.dashboard-chart > div:first-child span,
.dashboard-chart__days,
.dashboard-activity small {
	color: var(--design-muted);
	font-size: 0.4rem;
}

.dashboard-chart__bars {
	display: flex;
	height: 4.2rem;
	align-items: end;
	gap: 0.25rem;
	margin-block: 0.4rem 0.2rem;
	border-block-end: 1px solid var(--design-line);
	background: repeating-linear-gradient(
		to bottom,
		transparent 0 calc(25% - 1px),
		var(--design-line) calc(25% - 1px) 25%
	);
}

.dashboard-chart__bars i {
	flex: 1;
	border-radius: 0.15rem 0.15rem 0 0;
	background: color-mix(
		in oklch,
		var(--design-accent) 68%,
		var(--design-canvas)
	);
}

.dashboard-chart__bars i:nth-child(3n + 1) {
	background: var(--design-accent);
}

.dashboard-chart__days {
	display: flex;
	justify-content: space-between;
}

.dashboard-activity > strong {
	display: block;
	margin-block-end: 0.35rem;
	font-size: 0.5rem;
}

.dashboard-activity > div {
	display: flex;
	align-items: center;
	gap: 0.25rem;
	border-block-start: 1px solid var(--design-line);
	padding-block: 0.28rem;
}

.dashboard-activity > div > i {
	width: 0.35rem;
	height: 0.35rem;
	flex: 0 0 auto;
	border-radius: 50%;
	background: var(--design-accent);
}

.dashboard-activity > div > span {
	display: flex;
	min-width: 0;
	flex: 1;
	flex-direction: column;
	gap: 0.08rem;
}

.dashboard-activity b {
	overflow: hidden;
	font-size: 0.42rem;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.booking-heading {
	padding-block: 1rem 0.75rem;
}

.booking-heading h3 {
	font-size: clamp(1.3rem, 3.5vw, 2.2rem);
}

.booking-search {
	display: grid;
	grid-template-columns: 1.5fr 1fr 0.7fr auto;
	align-items: center;
	gap: 0.45rem;
	border: 1px solid var(--design-line);
	border-radius: 0.55rem;
	padding: 0.45rem;
	background: var(--design-surface);
	box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 0.06);
}

.booking-search > div {
	display: flex;
	min-width: 0;
	flex-direction: column;
	gap: 0.16rem;
	border-inline-end: 1px solid var(--design-line);
	padding-inline: 0.35rem;
}

.booking-search small {
	color: var(--design-muted);
	font-size: 0.43rem;
}

.booking-search strong {
	overflow: hidden;
	font-size: 0.5rem;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.booking-grid {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 0.55rem;
	margin-block-start: 0.8rem;
}

.booking-card {
	min-width: 0;
	overflow: hidden;
	border: 1px solid var(--design-line);
	border-radius: 0.5rem;
	background: var(--design-surface);
}

.booking-card__image {
	position: relative;
	display: grid;
	height: clamp(4.5rem, 11vw, 6.5rem);
	place-items: center;
	overflow: hidden;
	background:
		linear-gradient(145deg, transparent 42%, rgb(0 0 0 / 0.12)),
		color-mix(in oklch, var(--design-accent) 32%, var(--design-canvas));
}

.booking-card__image::before {
	width: 55%;
	height: 55%;
	border: 1px solid rgb(255 255 255 / 55%);
	border-radius: 45% 45% 0.35rem 0.35rem;
	background: color-mix(in oklch, var(--design-accent) 45%, white);
	content: "";
	transform: rotate(-4deg);
}

.booking-card__image--2::before {
	width: 47%;
	height: 62%;
	border-radius: 48%;
	transform: rotate(7deg);
}

.booking-card__image--3::before {
	width: 65%;
	height: 38%;
	border-radius: 0.35rem;
	transform: rotate(2deg);
}

.booking-card__image span {
	position: absolute;
	inset-inline-start: 0.35rem;
	inset-block-start: 0.35rem;
	border-radius: 999px;
	padding: 0.15rem 0.3rem;
	background: color-mix(in oklch, white 80%, transparent);
	color: var(--design-ink);
	font-family: var(--font-mono);
	font-size: 0.38rem;
}

.booking-card > div:last-child {
	display: flex;
	flex-direction: column;
	gap: 0.15rem;
	padding: 0.42rem;
}

.booking-card strong {
	overflow: hidden;
	font-size: 0.5rem;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.booking-card span,
.booking-card small {
	color: var(--design-muted);
	font-size: 0.4rem;
}

.booking-card small {
	color: var(--design-accent);
	font-weight: 650;
}

.phone-pair {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: clamp(0.5rem, 4vw, 2rem);
	width: 100%;
}

.phone {
	position: relative;
	width: clamp(10.5rem, 28vw, 13rem);
	flex: 0 1 auto;
	border: 0.35rem solid #202123;
	border-radius: 1.7rem;
	padding: 0.25rem;
	background: #202123;
	box-shadow: 0 1.2rem 2rem rgb(0 0 0 / 0.2);
}

.phone--secondary {
	margin-block-start: 2.2rem;
	transform: rotate(-5deg);
}

.phone--primary {
	z-index: 1;
	transform: rotate(3deg);
}

.phone__screen {
	position: relative;
	display: flex;
	min-height: 22rem;
	flex-direction: column;
	overflow: hidden;
	border-radius: 1.35rem;
	padding: 0.55rem 0.55rem 2.3rem;
	background: var(--design-paper);
	color: var(--design-ink);
}

.phone__status {
	display: flex;
	justify-content: space-between;
	padding-inline: 0.4rem;
	font-size: 0.45rem;
	font-weight: 700;
}

.phone__appbar {
	display: flex;
	align-items: center;
	gap: 0.35rem;
	margin-block: 0.65rem 0.9rem;
	font-size: 0.52rem;
	font-weight: 700;
}

.phone__logo,
.phone__avatar {
	display: grid;
	width: 1.15rem;
	height: 1.15rem;
	flex: 0 0 auto;
	place-items: center;
	border-radius: 0.38rem;
	background: var(--design-accent);
	color: white;
	font-size: 0.55rem;
}

.phone__avatar {
	width: 1rem;
	height: 1rem;
	margin-inline-start: auto;
	border: 2px solid var(--design-paper);
	border-radius: 50%;
	background: color-mix(
		in oklch,
		var(--design-accent) 35%,
		var(--design-canvas)
	);
}

.phone__eyebrow {
	margin: 0 0 0.35rem;
	color: var(--design-accent);
	font-family: var(--font-mono);
	font-size: 0.38rem;
	font-weight: 650;
	letter-spacing: 0.05em;
	text-transform: uppercase;
}

.phone__screen h3 {
	margin: 0;
	font-family: var(--font-heading);
	font-size: 1rem;
	font-weight: 650;
	letter-spacing: -0.045em;
	line-height: 1.08;
}

.phone__description {
	margin: 0.3rem 0 0.7rem;
	color: var(--design-muted);
	font-size: 0.48rem;
	line-height: 1.4;
}

.phone__metric {
	display: flex;
	flex-direction: column;
	gap: 0.2rem;
	border: 1px solid var(--design-line);
	border-radius: 0.75rem;
	padding: 0.55rem;
	background:
		linear-gradient(
			145deg,
			color-mix(in oklch, var(--design-accent) 12%, transparent),
			transparent
		),
		var(--design-surface);
}

.phone__metric > span {
	color: var(--design-muted);
	font-size: 0.42rem;
}

.phone__metric > strong {
	font-family: var(--font-heading);
	font-size: 0.84rem;
}

.phone__chart {
	display: flex;
	height: 2.1rem;
	align-items: end;
	gap: 0.2rem;
	border-block-end: 1px solid var(--design-line);
	padding-block-start: 0.4rem;
}

.phone__chart i {
	flex: 1;
	border-radius: 0.15rem 0.15rem 0 0;
	background: color-mix(in oklch, var(--design-accent) 65%, white);
}

.phone__chart i:nth-child(2n) {
	background: var(--design-accent);
}

.phone__actions {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 0.3rem;
	margin-block: 0.55rem;
	border-radius: 0.5rem;
	padding: 0.48rem 0.55rem;
	background: var(--design-accent);
	color: white;
	font-size: 0.48rem;
	font-weight: 650;
}

.phone__list-card {
	display: flex;
	align-items: center;
	gap: 0.35rem;
	margin-block-end: 0.4rem;
	border: 1px solid var(--design-line);
	border-radius: 0.55rem;
	padding: 0.4rem;
	background: var(--design-surface);
}

.phone__list-icon {
	width: 1.2rem;
	height: 1.2rem;
	flex: 0 0 auto;
	border-radius: 0.35rem;
	background: color-mix(
		in oklch,
		var(--design-accent) 22%,
		var(--design-canvas)
	);
}

.phone__list-card > div {
	display: flex;
	min-width: 0;
	flex: 1;
	flex-direction: column;
	gap: 0.1rem;
}

.phone__list-card strong,
.phone__list-card small {
	overflow: hidden;
	font-size: 0.42rem;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.phone__list-card span {
	overflow: hidden;
	color: var(--design-muted);
	font-size: 0.37rem;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.phone__list-card small {
	color: var(--design-accent);
}

.phone__tabs {
	position: absolute;
	inset-inline: 0.35rem;
	inset-block-end: 0.35rem;
	display: flex;
	justify-content: space-around;
	gap: 0.2rem;
	border: 1px solid var(--design-line);
	border-radius: 0.8rem;
	padding: 0.5rem 0.25rem;
	background: var(--design-paper);
	color: var(--design-muted);
	font-size: 0.38rem;
}

.project-preview__notice {
	margin: 0.75rem 0 0;
	font-size: 0.72rem;
	line-height: 1.5;
}

@media (max-width: 640px) {
	.project-preview__caption {
		align-items: flex-start;
		flex-direction: column;
		gap: 0.45rem;
	}

	.project-preview__stage {
		min-height: 20rem;
		padding: 0.55rem;
	}

	.project-preview__stage--mobile {
		min-height: 24rem;
	}

	.phone {
		width: min(10rem, calc((100% - 1.5rem) / 2));
		min-width: 0;
	}

	.phone-pair {
		gap: 0.5rem;
		min-width: 0;
		max-width: 100%;
		width: calc(100% - 0.5rem);
	}

	.website-screen {
		min-height: 18rem;
		padding: 0.7rem;
	}

	.website-nav__links {
		gap: 0.45rem;
	}

	.website-nav__links span:nth-child(n + 3) {
		display: none;
	}

	.website-nav__action {
		max-width: 5rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.editorial-layout {
		grid-template-columns: 1fr 0.8fr;
		gap: 0.6rem;
		padding-block: 1.2rem 0.8rem;
	}

	.editorial-art {
		min-height: 10rem;
	}

	.store-grid {
		gap: 0.35rem;
	}

	.store-card > div:last-child {
		flex-direction: column;
	}

	.dashboard-layout {
		grid-template-columns: 4.5rem minmax(0, 1fr);
		gap: 0.45rem;
	}

	.dashboard-sidebar {
		font-size: 0.43rem;
	}

	.dashboard-panels {
		grid-template-columns: 1fr;
	}

	.dashboard-activity {
		display: none;
	}

	.booking-search {
		grid-template-columns: 1fr 1fr;
	}

	.booking-search > div:nth-child(2) {
		border-inline-end: 0;
	}

	.booking-search > div:nth-child(3) {
		display: none;
	}

	.booking-grid {
		gap: 0.35rem;
	}

	.booking-card > div:last-child {
		padding: 0.3rem;
	}

	.phone {
		width: clamp(8.5rem, 39vw, 11rem);
		border-width: 0.28rem;
	}

	.phone__screen {
		min-height: 20rem;
		padding-inline: 0.45rem;
	}
}

@media (prefers-reduced-motion: reduce) {
	.project-preview *,
	.project-preview *::before,
	.project-preview *::after {
		scroll-behavior: auto !important;
		transition-duration: 0.01ms !important;
	}
}
</style>
