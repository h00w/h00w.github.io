---
title: "What happens to the batch that scores exactly 80?"
date: "2026-12-22"
description: "A one-character boundary in a workshop exercise shows why the policy belongs beside the test."
category: "Fellowship Notes"
tags: ["Turing Frontier Fellows", "Software Testing"]
readingTime: "1 min"
---

*Hendarmawan · 2026 Turing Frontier Fellows, 3 of 14 · September 17 · Virtual*

**Claude Code Foundations, Anthropic**

A training-data batch scored exactly 80. The exercise policy put it in the training-ready tier. The supplied program sent it for review. Above 80, the same code looked perfectly reasonable.

That was the participant exercise in the Turing–Anthropic Claude Code Foundations materials. The trainer’s opening example involved assigning data to shards. Fellows received a different problem in their own copy. Their task was to diagnose the tier boundary, correct the comparison and run the tests. A second exercise asked participants to turn a spot check of annotator agreement into a reusable skill.

## Why this one character matters

A coding assistant can make the red test turn green in two places. It can correct the classifier, or it can change what the test expects. Only the policy tells the reviewer which edit is legitimate. In this example, the intended top tier includes 80, so the classifier needs an inclusive comparison.

I would use the same exercise when mentoring an engineer on a release threshold. Write down what happens just below the threshold, exactly at it and just above it. Then ask the engineer to explain the middle case without opening the implementation. If the two of us give different answers, we have a policy decision to make before we have a coding task.

[Turing Frontier Fellows program](https://fellows.turing.com/)

[Previous: What belongs in a task you hand to a coding agent?](/blog/frontier-fellows-02-codex-for-swes/) · [Next: The sentence a meeting summary should leave unfinished](/blog/frontier-fellows-04-claude-cowork-foundations/)
