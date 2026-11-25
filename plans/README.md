# Animation improvement plans

| # | Title | Severity | Status | Depends on |
| --- | --- | --- | --- | --- |
| 001 | Polish hero entrance choreography | MEDIUM | TODO | — |
| 002 | Scroll-reveal for About and Services | MEDIUM | TODO | 001 (recommended) |

**Recommended order:** Run **001** first so hero load animations and new `hero-photo-reveal` keyframe exist before **002** adds scroll utilities — avoids overlapping class names and makes reduced-motion rules easier to merge once.

**Execute:** Hand any plan to an agent (`improve-animations execute 001-hero-entrance-polish.md`) or paste the plan into Agent mode.

**Commit stamp note:** Repository had no git HEAD when plans were written (`n/a`).