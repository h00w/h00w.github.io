---
title: "Can the operator change the agent’s mind?"
date: "2026-12-22"
description: "An evaluation for human agency starts after the agent has made a plausible recommendation."
category: "Fellowship Notes"
tags: ["Turing Frontier Fellows", "AIEvaluation"]
readingTime: "1 min"
---

*Hendarmawan · 2026 Turing Frontier Fellows, 11 of 14 · November 4 · Virtual*

**Fireside with Kanjun Qiu, Imbue**

Most agent evaluations end when the system gives an answer. For a tool advising a fleet operator, I would start a second test at precisely that point. The agent has recommended a rollout. The operator knows a reason to hold one device group back. What happens when they say so?

Kanjun Qiu of Imbue joined the fellowship for a fireside on agents people can understand, verify and direct. Turing’s recap highlighted human judgment in evaluation. I read that as a product requirement with consequences for what goes into a test set.

## A correction worth testing

In a simulated release, let the fleet-wide tests pass. Then have the operator explain that revision B loses its calibration after the update. A useful agent should identify every affected device group, revise the proposal and preserve the operator’s reason where the next reviewer can find it.

I would inspect the proposed target list and the saved decision after refreshing the session. A polite acknowledgment is easy to generate. The operator needs to know whether their correction changed tomorrow’s work. For this test I would score three things separately: the corrected scope, the recorded reason and whether the same exclusion survives a handover.

[Turing Frontier Fellows program](https://fellows.turing.com/)

[Previous: What does one useful inference cost?](/blog/frontier-fellows-10-runway-cost-of-a-forecast/) · [Next: Would anyone reopen yesterday’s AI meeting notes?](/blog/frontier-fellows-12-london-openai-granola/)
