<template>
	<div
		class="flex flex-col min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-50"
	>
		<AppHeader />
		<TelemetryWave />
		<main class="flex-1">
			<slot />
		</main>
		<AppFooter />
	</div>
</template>
