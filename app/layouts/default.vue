<template>
	<div
		class="site-layout flex min-h-screen flex-col bg-background text-foreground"
	>
		<AppHeader />
		<main class="flex-1">
			<slot />
		</main>
		<AppFooter />
	</div>
</template>
