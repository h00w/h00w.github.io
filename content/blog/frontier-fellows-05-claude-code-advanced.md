---
title: "When a coding agent needs the rule behind the repository"
date: "2026-12-22"
description: "A matching-service exercise connects repository instructions, tool access and reviewable plans."
category: "Fellowship Notes"
tags: ["Turing Frontier Fellows", "Embedded Systems"]
readingTime: "1 min"
---

*Hendarmawan · 2026 Turing Frontier Fellows, 5 of 14 · September 22 · Virtual*

**Claude Code Advanced, Anthropic**

A function can tell a coding agent how a score is calculated. It may say very little about who has authority to act on a change in that score. That was the distinction I took from the matching-service example in the advanced Claude Code workshop materials.

The example puts operational knowledge into repository instructions. A change that moves a match beyond a stated tolerance needs a talent partner’s sign-off. The workshop also uses a plan for a multi-file change and a tool connection that lets an agent ask the matching service about approaching review deadlines.

## What I would carry into firmware work

Imagine a repository that supports two revisions of the same instrument. Both accept the same update package. Only one can recover remotely from an interrupted installation. A short repository note can explain that history and point to the owner. A deployment check should enforce which revision enters a remote rollout.

I would ask for a read-only plan first: identify both revisions, trace where eligibility is decided and name the existing test that would reveal a mistake. That gives the maintainer a cheap opportunity to correct the agent’s model of the system. The eventual diff is much easier to judge when you already agree about the device that must be left out.

[Turing Frontier Fellows program](https://fellows.turing.com/)

[Previous: The sentence a meeting summary should leave unfinished](/blog/frontier-fellows-04-claude-cowork-foundations/) · [Next: A weekly report that can say “nothing changed”](/blog/frontier-fellows-06-claude-cowork-advanced/)
