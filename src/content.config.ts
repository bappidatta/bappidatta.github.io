import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { LAB_CATEGORIES, LAB_KINDS } from "./config";

const pillar = z.enum([
  "applied-ai",
  "agentic-engineering",
  "enterprise-engineering",
]);

const kind = z.enum(LAB_KINDS);

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Tech stack tags */
    tags: z.array(z.string()).default([]),
    demoUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    /** Featured projects appear on the home page */
    featured: z.boolean().default(false),
    /** Higher = shown first */
    order: z.number().default(0),
    date: z.coerce.date(),
    /** Which brand pillar this work belongs to */
    pillar,
    /** Professional work vs personal project vs experiment */
    kind,
    role: z.string().optional(),
    /** Employer and period — shown in the case-study rail */
    context: z.string().optional(),
    problem: z.string().optional(),
    outcome: z.string().optional(),
    /** Short architecture bullets shown in the case-study rail */
    architecture: z.array(z.string()).default([]),
    /** Key into the diagram registry in src/components/diagrams */
    diagram: z.enum(["rag-pipeline", "agentic-workflow", "toolkit-stack"]).optional(),
    /** True while any technical detail still needs confirmation from Bappi */
    needsReview: z.boolean().default(false),
  }),
});

const lab = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/lab" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(
      LAB_CATEGORIES.map((c) => c.id) as [string, ...string[]],
    ),
    kind,
    date: z.coerce.date(),
    link: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    needsReview: z.boolean().default(false),
    /** Draft entries are never published */
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, lab, blog };
