/**
 * Maps a numeric skill level (0–100) to a semantic label key
 * used in the i18n `skillsPage.levels.*` tree.
 */
export type SkillLevelKey = "expert" | "advanced" | "proficient" | "learning";

export function skillLevelKey(level: number, learning = false): SkillLevelKey {
	if (learning) return "learning";
	if (level >= 88) return "expert";
	if (level >= 70) return "advanced";
	return "proficient";
}

/** Returns 1–4 filled dots for a compact visual indicator. */
export function skillDots(level: number, learning = false): number {
	if (learning) return 1;
	if (level >= 88) return 4;
	if (level >= 70) return 3;
	return 2;
}
