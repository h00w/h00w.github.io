---
title: "Two branches, one cart: a lesson from Blossom Bowl"
date: "2026-12-22"
description: "The October Codex build prompted a test for changes that work separately and fail together."
category: "Fellowship Notes"
tags: ["Turing Frontier Fellows", "Software Engineering"]
readingTime: "1 min"
---

*Hendarmawan · 2026 Turing Frontier Fellows, 9 of 14 · October 14 · Virtual*

**Codex for Developers workshop, OpenAI**

Blossom Bowl was the project in Turing’s October Codex workshop with OpenAI. The recap described a live build, keeping context focused, using a short AGENTS.md to orient the agent, and working on parallel changes in separate worktrees. September’s Codex session left me thinking about writing one good ticket. October raised a harder question: what if two good tickets disagree?

## An exercise I would add to the build

Imagine a bowl-ordering app. One branch adds a quantity selector. Another introduces a checkout summary. Both developers have good reason to write a test for a single bowl, and both tests pass. Order two bowls and the cart can show the right items while the summary charges for one.

Before splitting those tasks, I would write down what quantity means at the boundary. Is the price stored per bowl or for the whole line? What should happen when quantity changes after the summary is open? Let each branch implement against the same example, then run that example again on the combined change.

I like worktrees for keeping unfinished edits apart. The thing I would add to the handover is the tiny order that crosses both branches. A reviewer can place it in under a minute and see whether the two pieces still agree.

[Event program](https://luma.com/75su8enp)

[Previous: What happens after a technician stops dictating?](/blog/frontier-fellows-08-agi-house-voice-and-workflows/) · [Next: What does one useful inference cost?](/blog/frontier-fellows-10-runway-cost-of-a-forecast/)
