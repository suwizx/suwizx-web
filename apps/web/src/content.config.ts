import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { techNames } from "./data/tech-icons";

const works = defineCollection({
  loader: glob({ base: "./src/content/works", pattern: "*.yaml" }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      /** Shown without opening "Show more works" */
      featured: z.boolean().default(false),
      role: z.string(),
      period: z.string().optional(),
      image: image().optional(),
      /** The first item is always visible, the rest sit behind "More details" */
      description: z.array(z.string()).min(1),
      tech: z.array(z.enum(techNames)),
      links: z.array(z.url()).default([]),
    }),
});

const awards = defineCollection({
  loader: file("./src/content/awards.yaml"),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      logo: image(),
      description: z.string(),
    }),
});

const activities = defineCollection({
  loader: file("./src/content/activities.yaml"),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      /** Shown without opening "Show more activities" */
      featured: z.boolean().default(false),
      logo: image(),
      description: z.string(),
    }),
});

export const collections = { works, awards, activities };
