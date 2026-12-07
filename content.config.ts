import { defineContentConfig, defineCollection, z } from "@nuxt/content";

export default defineContentConfig({
	collections: {
		content: defineCollection({
			type: "page",
			source: "**",
			schema: z.object({
				date: z.coerce.date().optional(),
				updated: z.coerce.date().optional(),
				author: z.string().optional(),
				category: z.union([z.string(), z.array(z.string())]).optional(),
				tags: z.array(z.string()).default([]),
				image: z.string().optional(),
				imageAlt: z.string().optional(),
				draft: z.boolean().default(false),
				featured: z.boolean().default(false),
				lang: z.string().optional(),
				order: z.number().optional(),
				status: z.string().optional(),
				scope: z.enum(["small", "medium"]).optional(),
				live: z.string().url().optional(),
			}),
		}),
		timeline: defineCollection({
			type: "data",
			source: "data/timeline/*.yml",
			schema: z.object({
				year: z.string(),
				title: z.union([z.string(), z.record(z.string(), z.string())]),
				text: z.union([z.string(), z.record(z.string(), z.string())]).optional(),
			}),
		}),
		services: defineCollection({
			type: "data",
			source: "data/services/*.yml",
			schema: z.object({
				title: z.union([z.string(), z.record(z.string(), z.string())]),
				description: z
					.union([z.string(), z.record(z.string(), z.string())])
					.optional(),
				order: z.number().optional(),
				tags: z.array(z.string()).default([]),
			}),
		}),
		skills: defineCollection({
			type: "data",
			source: "data/skills/*.yml",
			schema: z.object({
				title: z.union([z.string(), z.record(z.string(), z.string())]),
				order: z.number().optional(),
				items: z
					.array(
						z.object({
							name: z.string(),
							icon: z.string().optional(),
							level: z.number().min(0).max(100).optional(),
							learning: z.boolean().optional(),
						}),
					)
					.default([]),
			}),
		}),
	},
});
