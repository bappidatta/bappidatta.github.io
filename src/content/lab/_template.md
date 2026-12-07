---
title: Template — copy this file to add a lab entry
description: Draft template. Duplicate this file, rename it, set draft to false, and fill in the fields.
category: rag-experiments
kind: Experiment
date: 2026-01-01
tags: []
draft: true
---

This file exists so the lab collection stays valid while it has no published entries, and
so the frontmatter contract is documented in one place.

To publish an entry:

1. Copy this file to a new name, for example `chunking-strategy-comparison.md`.
2. Set `draft: false`.
3. Set `category` to one of the ids in `LAB_CATEGORIES` in `src/config.ts`.
4. Set `kind` to one of `LAB_KINDS` — Professional Project, Personal Project, Prototype,
   Experiment, or Research / Learning.
5. Set `date` to the real date of the work.
6. Add `link` or `repoUrl` only if the artifact is public.
7. Set `needsReview: true` if any technical detail is still unconfirmed.

Only add entries for work that actually exists. Do not list concepts that have not been
built.
