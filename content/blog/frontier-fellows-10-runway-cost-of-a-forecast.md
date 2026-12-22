---
title: "What does one useful inference cost?"
date: "2026-12-22"
description: "Mary Liu’s finance fireside connected compute forecasting with an overlooked denominator in Edge AI pilots."
category: "Fellowship Notes"
tags: ["Turing Frontier Fellows", "Fin Ops"]
readingTime: "1 min"
---

*Hendarmawan · 2026 Turing Frontier Fellows, 10 of 14 · October 22 · Virtual*

**AI for Finance with Mary Liu, Runway**

“Cost per inference” looks precise on a slide. On a device fleet, I would first ask what happens to retries. A team counting attempts and a team counting completed jobs can show different unit costs for the same deployment, and both can calculate their numbers correctly.

In Turing’s recap of the finance fireside, Mary Liu, CFO of Runway, described forecasting compute with inputs such as hardware prices, training runs and inference demand. The recap also described an automated first pass at journal entries with a human review step. The connection I drew was that automation depends on agreeing what the numbers represent.

## A deliberately small forecast

Suppose a pilot costs 120 units of currency in a week. It records 1,000 inference attempts and delivers 800 usable results. Cost per attempt is 0.12. Cost per useful result is 0.15. If the team has budgeted for the first number and promised the second outcome, a cheaper model is only one possible response. The problem could be repeated work after a connection drops.

For an R&D review I would put both denominators beside the forecast and record how we determined a result was usable. When conditions change, the team can rerun the scenario and explain the movement. That is a more productive finance discussion than arguing over the last decimal place.

[Turing Frontier Fellows program](https://fellows.turing.com/)

[Previous: Two branches, one cart: a lesson from Blossom Bowl](/blog/frontier-fellows-09-codex-blossom-bowl/) · [Next: Can the operator change the agent’s mind?](/blog/frontier-fellows-11-imbue-human-agency/)
