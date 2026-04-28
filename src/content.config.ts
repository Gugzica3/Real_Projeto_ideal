import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * MODEL — schemas Zod que validam todo conteúdo institucional.
 * Erros aparecem em build time, não em produção.
 */

const policy = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/policies" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    updatedAt: z.string().datetime().or(z.string()),
    pendingLegalReview: z.boolean().default(false),
  }),
});

export const collections = { policy };
