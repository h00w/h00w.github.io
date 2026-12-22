---
title: "Who gets to change the status field?"
date: "2026-12-22"
description: "Airtable’s New York session prompted a practical design for handing off device support cases."
category: "Fellowship Notes"
tags: ["Turing Frontier Fellows", "Airtable"]
readingTime: "1 min"
---

*Hendarmawan · 2026 Turing Frontier Fellows, 7 of 14 · October 1 · New York*

**Future of Work: Agent Driven, Airtable**

If you want to understand a team’s workflow, open a real case and ask three people what “resolved” means. The support engineer may mean the symptom has gone away. The developer may mean a fix has merged. The field technician may still be waiting for the customer to confirm that the instrument works.

The New York fellowship session with Airtable’s Mikayla LaRosa put that shared understanding of work on the agenda. The organizer’s briefing named Omni, field agents, external tool connections through MCP, and controls such as permissions and approval flows.

## One row I would design differently

For a device support case, I would store the reported symptom, the proposed cause and the customer’s confirmation in separate fields. An assistant could extract the symptom from the ticket and suggest a technician based on the device family. A technician could record what happened on site. Closing the case would require the named owner to check the confirmation.

The advantage is visible when someone reopens the case. The team can see which observation changed and who acted on it. If all we keep is a single status cell, everyone inherits the same word and a different story. My starting point for an agent-driven workflow is an afternoon spent agreeing on that word.

[Event program](https://luma.com/turing-airtable-ny)

[Previous: A weekly report that can say “nothing changed”](/blog/frontier-fellows-06-claude-cowork-advanced/) · [Next: What happens after a technician stops dictating?](/blog/frontier-fellows-08-agi-house-voice-and-workflows/)
