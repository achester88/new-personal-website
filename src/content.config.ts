import { kEnableArchive } from "$consts";
import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  loader: glob({
    base: "./content/article",
    pattern: ["**/*.typ", "!blog-tags.typ", "!helpers.typ"],
  }),
  schema: z.object({
    title: z.string(),
    author: z.string().optional(),
    description: z.any().optional(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional().default(false),
  }),
});

const project = defineCollection({
  loader: glob({ base: "./content/project", pattern: "**/*.typ" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    platform: z.string().optional(),
    stack: z.array(z.string()).default([]),
    website: z.string().optional(),
    github: z.string().optional(),
    heroImage: z.string().optional(),
    draft: z.boolean().optional().default(false),
  }),
});

const archive = kEnableArchive
  ? {
      archive: defineCollection({
        loader: glob({ base: "./content/archive", pattern: "**/*.typ" }),
        schema: z.object({
          title: z.string(),
          author: z.string().optional(),
          description: z.any().optional(),
          date: z.coerce.date(),
          indices: z.array(z.string()).optional(),
          updatedDate: z.coerce.date().optional(),
          tags: z.array(z.string()).optional(),
        }),
      }),
    }
  : {};

export const collections = { blog, project, ...archive };
