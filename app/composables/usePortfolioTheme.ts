export type PortfolioColorTheme =
	| "default"
	| "depthfold"
	| "ocean"
	| "forest"
	| "sunset"
	| "violet";

export const portfolioColorThemes: PortfolioColorTheme[] = [
	"default",
	"depthfold",
	"ocean",
	"forest",
	"sunset",
	"violet",
];

export function usePortfolioTheme() {
	return useCookie<PortfolioColorTheme>("portfolio-color-theme", {
		default: () => "default",
		maxAge: 60 * 60 * 24 * 365,
		sameSite: "lax",
	});
}
