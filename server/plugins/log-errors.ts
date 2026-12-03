export default defineNitroPlugin((nitroApp) => {
	nitroApp.hooks.hook('error', (error, ctx) => {
		console.error('[ERR]', ctx?.event?.path, error?.stack);
	});
});