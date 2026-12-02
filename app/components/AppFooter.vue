<script setup lang="ts">
const year = new Date().getFullYear();

const links = [
	{ label: "Home", to: "/" },
	{ label: "About", to: "/about" },
	{ label: "Projects", to: "/projects" },
	{ label: "Contact", to: "/contact" },
];
</script>

<template>
	<footer class="site-footer">
		<div class="footer-content">
			<NuxtLink class="brand" to="/" aria-label="Go to homepage">
				Portfolio<span aria-hidden="true">.</span>
			</NuxtLink>

			<nav aria-label="Footer navigation">
				<NuxtLink v-for="link in links" :key="link.to" :to="link.to">
					{{ link.label }}
				</NuxtLink>
			</nav>

			<p class="copyright">
				© {{ year }} Portfolio. All rights reserved.
			</p>
		</div>
	</footer>
</template>

<style scoped>
.site-footer {
	border-top: 1px solid #e5e7eb;
	padding: 2rem 1.5rem;
	color: #6b7280;
}

.footer-content {
	max-width: 72rem;
	margin: 0 auto;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 1.5rem;
}

.brand {
	color: #111827;
	font-size: 1.125rem;
	font-weight: 700;
	text-decoration: none;
}

.brand span {
	color: #6366f1;
}

nav {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 1.25rem;
}

nav a {
	color: inherit;
	font-size: 0.875rem;
	text-decoration: none;
	transition: color 150ms ease;
}

nav a:hover,
nav a:focus-visible {
	color: #4f46e5;
}

.copyright {
	margin: 0;
	font-size: 0.8125rem;
}

@media (max-width: 640px) {
	.footer-content {
		flex-direction: column;
		text-align: center;
	}
}
</style>
