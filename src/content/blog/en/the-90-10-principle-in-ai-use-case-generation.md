---
title: "The 90/10 Principle in AI Use-Case Generation"
description: "Draft technical note on designing the AI Data Use Case Accelerator: letting AI draft ~90% of technical artifacts while keeping the critical 10% under human engineering review."
pubDate: 2026-11-12
lang: "en"
category: "Applied AI"
readingTime: "4 min"
draft: false
---

> **Draft note:** Seeded technical post reflecting the real architecture and KPIs of the Hackathon Atmira project so you can refine or expand it directly in Markdown.

Turning a raw business problem and a messy dataset into a structured technical proposal typically takes days of meetings, manual modeling, boilerplate pipelines, and documentation. During the **Hackathon Atmira** (`github.com/alarico97/Hackathon-Atmira`), we built the **AI Data Use Case Accelerator** in Python around a simple rule: **90% AI generation, 10% human engineering review**.

## Why 100% autonomous generation fails in engineering

Trying to automate 100% of a data & AI architecture without human checkpoints usually produces brittle proposals—plausible-looking text that silently breaks schema assumptions or misses operational constraints.

The 90/10 split flips the bottleneck:

- **~90% heavy lifting by AI:** drafting consistent structure, boilerplate code, diagrams, and documentation in minutes instead of days.
- **10% high-leverage human review:** validating domain trade-offs, security boundaries, and business priorities.

## Eight deterministic artifacts per use case

Instead of a single free-form chat response, every run produces **8 standardized artifacts** per case:

1. **MoSCoW requirements** to align scope early.
2. **Data model** defining entities and relationships.
3. **Data pipeline** structure.
4. **Implementation code** in Python.
5. **Automated tests** covering expected behaviors.
6. **Mermaid diagrams** for clear system communication.
7. **Technical documentation** ready to share.
8. **Automated validation** verifying structural completeness before handoff.

## Takeaway

The biggest productivity gain does not come from replacing engineering judgment—it comes from removing the blank-page tax so engineers spend their time reviewing architecture rather than formatting repetitive deliverables.
