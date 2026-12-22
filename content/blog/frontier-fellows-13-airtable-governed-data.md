---
title: "Where should an approval live when the AI tool changes?"
date: "2026-12-22"
description: "Airtable’s contract and brand-review demos offer a design lesson for industrial fleet releases."
category: "Fellowship Notes"
tags: ["Turing Frontier Fellows", "Edge AI"]
readingTime: "1 min"
---

*Hendarmawan · 2026 Turing Frontier Fellows, 13 of 14 · November 19 · Virtual · November 20 at midnight in Stockholm*

**Build at the Edge, Govern at the Center, Airtable**

Two examples from Zack Ridenour’s Airtable session were a good distance from my own field: analyzing regulatory documents in contract operations, and checking marketing material against brand rules. What made them relevant to industrial Edge AI was where the evidence and the decision lived.

Turing’s recap described three layers: the interface people use, the logic that moves work forward, and the governed data underneath. Here “edge” referred to teams building their own workflows. My world has a physical edge too, in devices that keep operating after the dashboard closes. That makes the location of the approval especially important.

## A tool-swap test for a fleet release

Suppose an assistant flags an evaluation report for a model update. The reviewer accepts it for hardware revision A and asks for another run on revision B. I would store the model version, hardware revision, report reference, named reviewer and decision in a shared release record. The assistant’s chat is a convenient place to discuss that record.

Now change the assistant. Can a colleague reconstruct why A can proceed and B must wait? If the answer depends on finding the original chat, I would move the missing information into the release record. That is the practical test I took from two demos outside my domain.

[Turing Frontier Fellows program](https://fellows.turing.com/)

[Previous: Would anyone reopen yesterday’s AI meeting notes?](/blog/frontier-fellows-12-london-openai-granola/) · [Next: Which language did your pilot actually test?](/blog/frontier-fellows-14-bengaluru-language-and-adoption/)
