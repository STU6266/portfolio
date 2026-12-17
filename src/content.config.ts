import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const text = z.string().trim().min(1);
const projectLink = z.url({ protocol: /^https$/ });

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.mdx" }),
  schema: ({ image }) => {
    const screenshot = z.object({
      src: image(),
      alt: text.max(240),
      caption: text.optional(),
    });

    const metadata = z.object({
      title: text,
      summary: text,
      category: text,
      status: z.enum([
        "concept",
        "alpha",
        "in-progress",
        "live",
        "completed",
        "archived",
      ]),
      statusLabel: text,
      year: z.number().int().min(1900).max(9999),
      role: text,
      featured: z.boolean().default(false),
      priority: z.number().int().positive().optional(),
      draft: z.boolean().default(true),
      updatedAt: z.iso.date().optional(),
      stack: z.array(text).min(1),
      demonstrates: z.array(text).min(1),
      focusSteps: z.array(text).min(2).optional(),
      privateSource: z.boolean().default(false),
      links: z.object({
        github: projectLink.optional(),
        githubLabel: text.optional(),
        live: projectLink.optional(),
      }),
      accent: z.enum(["brand", "accent"]).default("accent"),
    });

    // Each media variant defines what the layout can safely render.
    return z
      .discriminatedUnion("heroVariant", [
        metadata.extend({
          heroVariant: z.literal("architecture"),
          screenshots: z.never().optional(),
        }),
        metadata.extend({
          heroVariant: z.literal("image"),
          screenshots: z.tuple([screenshot]),
        }),
        metadata.extend({
          heroVariant: z.literal("gallery"),
          screenshots: z.tuple([screenshot, screenshot]).rest(screenshot),
        }),
      ])
      .refine(
        (project) =>
          project.privateSource
            ? !project.links.github
            : project.draft ||
              Boolean(project.links.github || project.links.live),
        {
          path: ["links"],
          message:
            "Private source must omit GitHub links. Other published projects need a source or demo link.",
        },
      );
  },
});

export const collections = { projects };
