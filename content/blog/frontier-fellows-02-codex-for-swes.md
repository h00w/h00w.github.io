---
title: "What belongs in a task you hand to a coding agent?"
date: "2026-12-22"
description: "The September Codex session made me look again at the brief a reviewer receives with a patch."
category: "Fellowship Notes"
tags: ["Turing Frontier Fellows", "Software Engineering"]
readingTime: "1 min"
---

*Hendarmawan · 2026 Turing Frontier Fellows, 2 of 14 · September 9 · Virtual*

**Codex for SWEs with Nicolas Bonamy, OpenAI**

“Fix the updater” sounds like a reasonable ticket until you ask two engineers what success looks like. One might add retries. The other might preserve a partially downloaded file. Both could produce a passing test and still disagree about the intended behavior.

Nicolas Bonamy’s Codex for SWEs session opened Turing’s speaker series. The organizer’s recap emphasized how coding agents change collaboration and delivery inside engineering teams. The question I took from it was what one engineer owes another when an agent writes the first patch.

## The brief I would give

Consider an interrupted firmware download. On reconnection, this device should resume the same approved image. If the image version has changed, it should discard the partial download and report why. I would put those two cases in the issue, identify where the device stores the version, and ask for the smallest change that satisfies both.

The reviewer should receive a diff and a way to reproduce each outcome. If “resume” has a different meaning on the older bootloader, the agent has found a design question. I would want that question back before it writes either behavior into the code. That is already a useful result from delegation.

[Turing Frontier Fellows program](https://fellows.turing.com/)

[Previous: The question I brought to the Turing Frontier Fellows](/blog/frontier-fellows-01-kickoff/) · [Next: What happens to the batch that scores exactly 80?](/blog/frontier-fellows-03-claude-code-foundations/)
