# Capability map

**Every job Jase's businesses must do again and again, who does it today, and how far it runs without a person.** Goal (Jase, 2026-12-11): "what we need for all of our business to run, autonomously. And that's the idea of OS Flow." So this map is the one list every new agent team is built against, instead of one plan at a time.

**How to use it.** Find the job in its area, read who covers it, and build only the gap. Reuse an Anthropic plugin skill before writing a role, and a thin role before building an app; a new team still follows `../README.md` § Add a new team. When a team ships or a row changes, update the row in the same change.

**Autonomy levels.** Manual: a person does it. Agent-assisted: an agent drafts or checks when asked. Agent-run with approval: an agent runs the job end to end and stops for the owner's go. Autonomous: runs on its own inside the standing rules below.

**Citations** read `repo: path`. Repos are under `yeunglee95-gif` except `geniotek-platform` (Geniotek-Software). Anthropic plugin skills read `plugin:skill`. "Unknown" means the sources did not say; check before building on it.

## Product and hardware

The plan's first stage: learn AI in product development and build one AI-integrated physical product. Hardware and firmware run in Antigravity on each person's Windows PC (`hardware-pc-setup.md`).

| Capability | Who covers it today | Autonomy today | Next step |
|---|---|---|---|
| Product idea research and validation | geniotek-platform: `product-idea-research` tool (Stage 1, `app/stages/s01-idea-and-research/`) | Agent-assisted | Run it on Jase's own product idea before any board is drawn |
| Product requirements and system architecture (device, firmware, cloud AI) | Gap. Neo's H1 hardware PRD is the only precedent (claude-os: `Neo/ROADMAP.md`) | Manual | Brief dev-team `architect` with a hardware PRD template (gap 3) |
| Schematic and PCB | Electrical engineer, with the agent editing KiCad files and checking with `kicad-cli` (`hardware-pc-setup.md` §3) | Agent-assisted, set up 2026-12-11 | Run the guide's first board task on every engineer's PC |
| Firmware | Gap: no firmware or software engineers (geniotek-os: `MEMORY.md` § TEAM) | Manual | Firmware lane in the hardware `AGENTS.md` template (gap 1) |
| Enclosure and mechanical CAD | Mechanical engineers in Solid Edge; build123d for agent-written parts (guide §5) | Agent-assisted, trial | Keep Solid Edge in charge; try build123d on one bracket |
| Exterior design and renders | Sketch, then Vizcom; KeyShot or Blender by hand (guide §6) | Manual | Nothing until the product is chosen |
| BOM, part numbers and unit cost | `kicad-cli sch export bom` (guide §3); geniotek-os: `Tools/Landed Cost Model/` | Agent-assisted | Feed the BOM export into the Landed Cost Model |
| Hardware design review (ERC, DRC, DFM, BOM) | Gap: the dev-team review stage covers software only | Manual | Thin `hardware-reviewer` role (gap 2) |
| Prototype build and test | Engineers; prototype shops as pass-through (geniotek-os: `Service/Standard Delivery Procedure.md`) | Manual | A test-log template the agent fills from bench notes |
| Factory sourcing and audit | Sourcing hire and Geniotek's SOP; the audited factory database has no owner's scores yet (geniotek-os: `MEMORY.md` Active Threads) | Manual | Geniotek's call; needed before Kickstarter quotes |
| Ordering boards and parts | The owner only (guide §3, hardware `AGENTS.md` template) | Manual by rule | Stays manual |

## Software

| Capability | Who covers it today | Autonomy today | Next step |
|---|---|---|---|
| Plan, build, gate, review and approve an app | `dev-team` (eleven roles, `../plugins/dev-team/workflows/milestone-loop.md`), used by os-flow and geniotek-os (Client Desk) | Agent-run with approval | Pin it in the training app and platform, which use their own roles today |
| Security review | `dev-team` `security-reviewer`; built-in `security-review` | Agent-run with approval | None |
| Build board and asks for Jase | `forge` plugin | Autonomous for board moves | None |
| Long sessions, workers and cost | `auto-handoff`, `cache-tax`, `crew-progress`, toolkit `orchestrator`, `../plugins/dev-team/evals/ROUTING.md` | Autonomous | None |
| Deploy checks and incidents | `engineering:deploy-checklist`, `engineering:incident-response` | Unknown use | Name them in an app's `AGENTS.md` before its first outside user |
| Hosted runs of agent teams and apps inside OS Flow | os-flow: M7 hosted runs, M9 Apps core (`routine/VISION-ROADMAP-2026-11-22.md`) | Not built | Build target for every "autonomous" row below |
| Hardware and firmware repos on GitHub, reviewable from Claude Code | `hardware-pc-setup.md` §7 | Manual | Create the first product repo with its Forge |

## Design

| Capability | Who covers it today | Autonomy today | Next step |
|---|---|---|---|
| App screens and design system | `design-team`: `designer`, `design-auditor`, `design-critic` | Agent-run with approval | None |
| Marketing visuals (landing pages, emails, ad direction) | `designer` (marketing pieces when asked); `small-business:canva-creator` | Agent-assisted | Use for the Kickstarter page (gap 8) |
| Brand kits | geniotek-os: `Marketing/Branding/`; `small-business:brand-style`; os-flow M11 brand kit | Agent-assisted | A brand file per channel, which the media team reads |
| Industrial design of the product | Vizcom and hand sketches (guide §6) | Manual | Unknown; decide once the product is chosen |
| User research | `design:user-research`, `design:research-synthesis` | Unknown use | Run before the product's PRD is frozen |

## Media and content

The plan's second stage: a YouTube and Instagram channel documenting AI in hardware development.

| Capability | Who covers it today | Autonomy today | Next step |
|---|---|---|---|
| Scripts from project records | `media-team` `scriptwriter` (in progress, branch `claude/media-team`) | Agent-run with approval, once merged | Merge, then script the first build episode from the product repo's Forge |
| Motion graphics | `media-team` `motion-designer` (HyperFrames, in progress) | Agent-run with approval, once merged | Needs an eval case with a renderer |
| Editing, captions, exports per platform | Video editor (person); `media-team` `editor` (in progress) | Manual today | Editor role drafts, the video editor finishes |
| Video check against script, brand and consent | `media-team` `media-reviewer` (in progress) | Agent-run, read-only, once merged | None |
| Screen recordings | Neo; a recorder bubble was requested 2026-12-03 (claude-os: `Neo/MEMORY.md`) | Unknown whether built | Confirm on Neo's Forge |
| Content calendar and social posts | `marketing:content-creation`, `small-business:social-content-engine`; Geniotek's Content Production OS on Miro (geniotek-os: `Marketing/MEMORY.md`) | Agent-assisted | One calendar for the new channel (gap 6) |
| UGC scripts and AI-avatar ads | OPINE routines `opine-weekly-script`, `avatar-engine-weekly-update` (opine-os: `routines.yaml`) | Agent-run with approval, OPINE only | Media team takes ads later, under the consent rule |
| Publishing and uploads | The owner only | Manual by rule | Stays manual |
| Channel analytics | Gap: Geniotek's YouTube and Instagram state is "not yet set" (geniotek-os: `Marketing/YouTube/MEMORY.md`) | Manual | Weekly read (gap 6) |

## Marketing

| Capability | Who covers it today | Autonomy today | Next step |
|---|---|---|---|
| Positioning and campaign plans | geniotek-os: `Marketing/AGENTS.md`; `marketing:campaign-plan`, `marketing:competitive-brief` | Agent-assisted | None |
| SEO and AI-answer visibility | geniotek-os: `Marketing/SEO/`; `marketing:seo-audit`, `small-business:seo-ai-visibility`; open-seo (fork) | Agent-assisted | None |
| Websites | geniotekdev.com on Framer, run by a marketer (geniotek-os: `Marketing/Website/AGENTS.md`); opineway.com on Shopify | Agent-assisted | `design-auditor` checks before a change goes live |
| Email capture and nurture | Gap: the Academy articles have no email capture (geniotek-os: `Marketing/MEMORY.md`); OPINE on Klaviyo | Manual | Capture plus `marketing:email-sequence` (gap 7) |
| Paid ads | OPINE `marketing-analyst` weekly run (opine-os); `small-business:ad-manager`; Geniotek runs none | Agent-run with approval, OPINE analysis only | None until Kickstarter |
| Performance reports | OPINE weekly analyst; Marketing-Dashboard (repo); `marketing:performance-report` | Agent-run, OPINE only | Same report for the channel (gap 6) |
| Kickstarter campaign: page, reward tiers, pre-launch list, launch plan | Mostly a gap. Grids Lab has a `campaign-strategist` role and a launch-plan skeleton, every field still empty (claude-os: `Grids Lab/agents/campaign-strategist/`) | Manual | Gap 8 |
| Ad and copy claims check | opine-os: `MEMORY.md` § CLAIMS, OPINE only | Agent-assisted | Same check for the product's claims |

## Sales and partnerships

| Capability | Who covers it today | Autonomy today | Next step |
|---|---|---|---|
| Finding leads | Cold-Email-Autosearch-Leads, Cold-Email-Shopify-Leads (repos); `small-business:lead-finder` | Unknown | Read those repos' state before building more |
| Outreach sequences and sending | Cold-Email-SMTP-Sender, Cold-Email-API-Sender (repos); `small-business:outreach-composer` | Unknown; lead-sources sent nothing as of 2026-10-11 (os-flow: `memory/geniotek-and-cold-email.md`) | Confirm what sends today |
| Inbound intake, quotes and follow-ups | Geniotek Client Desk (geniotek-os: `ROADMAP.md`, P4 running, P5 and P6 queued) | Agent-run with approval | Finish P5 and P6 |
| Proposals | Client Desk Flow B (P5); `small-business:proposal-builder` | Agent-assisted | Arrives with P5 |
| CRM | Client Desk `clients/` folders (Geniotek); `small-business:crm-autopilot` | Agent-assisted | None |
| Partner agencies and manufacturers | geniotek-os: `Partnerships/` | Manual | Unknown priority; Geniotek's call |
| Call booking | tymeslot (repo) | Unknown | Unknown |

## Customer service

| Capability | Who covers it today | Autonomy today | Next step |
|---|---|---|---|
| Geniotek client email and replies | Client Desk reply drafts | Agent-run with approval | None |
| OPINE customer email and tickets | `small-business:ticket-deflector`, `small-business:inbox-manager` | Unknown use | Check OPINE's inbox flow |
| Reviews and reputation | `small-business:review-reputation` | Not set up | After first sales |
| Kickstarter backer questions and updates | Gap | Manual | After launch; draft-only role (gap 8) |
| Product changelog | geniotek-website-changelog (repo) | Unknown | Unknown |
| Meeting notes and answers from live data | claude-os: `Meeting Agent/` (phase 1); os-flow M17 and M18 | Agent-assisted | None now |

## Finance

| Capability | Who covers it today | Autonomy today | Next step |
|---|---|---|---|
| Bookkeeping and accounts | External bookkeeper and accountant (geniotek-os: `Finance/MEMORY.md`) | Manual, outsourced | None |
| Cash, burn and runway snapshot | geniotek-os: `Finance/Financial Snapshot.md`; `small-business:business-pulse`, `small-business:cash-flow-snapshot` | Manual; key numbers still open (geniotek-platform: `MEMORY.md`) | Gap 11 |
| Invoices and collections | `small-business:invoice-chase`; QuickBooks connector on the account | Manual | Which ledger Geniotek uses is unknown |
| Bills and payments | `small-business:ap-processor`, `small-business:pay-the-bills` | Manual; payments are the owner's | Drafts only |
| Month-end close and reconciliation | `small-business:month-end-prep`, `finance:reconciliation`, `finance:close-management` | Unknown | Needs the ledger connected (geniotek-os: `Finance/AGENTS.md`) |
| Pricing and quotes | geniotek-os: `Service/Pricing & Commission Reference.md`; Client Desk P4 | Agent-assisted | None |
| Unit economics | OPINE `finance` agent (opine-os: `agents/finance/`) | Agent-assisted | Same model for the Kickstarter product (gap 10) |
| Tax | Accountant; `small-business:tax-prep` covers US federal only | Manual | None |

## HR and people

| Capability | Who covers it today | Autonomy today | Next step |
|---|---|---|---|
| Hiring: posts, screening, interview kits | geniotek-os: `HR/`; `small-business:job-post-builder`, `small-business:hiring-screener` | Agent-assisted | None |
| Team training | geniotek-team-training-app (live, the team uses it; units are marketing so far) | Agent-assisted content | An AI-in-hardware unit (gap 4) |
| Agent tool setup for each person | `hardware-pc-setup.md` | Manual | Add a Claude Code setup page when a second guide is needed |
| KPIs and reviews | geniotek-os: the H8 KPI guide in `HR/HR Resources/` | Manual | None |
| Payroll | Finance staff; `small-business:payroll-prep` (Gusto or QuickBooks) | Manual | Unknown fit for Dongguan payroll |
| Employment contracts | geniotek-os: `HR/HR Resources/` | Manual, with counsel | None |

## Operations and IT/security

| Capability | Who covers it today | Autonomy today | Next step |
|---|---|---|---|
| SOPs and runbooks | Geniotek SOP on Notion and Miro; `operations:process-doc`, `operations:runbook` | Agent-assisted | None |
| Legal documents (MSA, NNN) | geniotek-os: `Operations/`; `small-business:contract-review` | Agent-assisted, Jase reviews | None |
| Credentials | Composio (`../MEMORY.md`, 2026-11-26) | Agent-run | None |
| Network, VPS and AI access | claude-os: `VPS Setup/`; Clean-IP-Checker-AI-Hub (repo) | Agent-assisted | None |
| Scheduled automations, and checking they ran | OPINE `routines.yaml` with its verify rule; no view across businesses | Agent-run, OPINE only | Gap 12 |
| Inventory and fulfillment | OPINE `logistics` agent; `small-business:inventory-planner` | Agent-assisted, OPINE only | Kickstarter fulfillment (gap 10) |
| Product certification (FCC, CE, battery, radio) | Gap | Manual | Gap 9 |
| Vendor and risk reviews | `operations:vendor-review`, `operations:risk-assessment` | Unknown use | None |

## Strategy and the founder's own decisions

| Capability | Who covers it today | Autonomy today | Next step |
|---|---|---|---|
| Weighing a choice the way Jase does | toolkit `decide` | Agent-assisted | None |
| One list of what needs Jase | Each project's Forge Needs you; Neo M3 digest across boards (claude-os: `Neo/ROADMAP.md`) | Autonomous digest | None |
| One brain across businesses | os-flow: M4d Floki across businesses, M8 knowledge moves in | In build | None |
| Weekly business pulse | `small-business:monday-brief`, `operations:status-report` | Not set up | After gap 11 |
| Board-style strategy review | Founder-skill board review, run ad hoc (geniotek-os: `MEMORY.md`) | Agent-assisted | None |
| This map | This file | Manual | Update a row whenever a team ships |

## Gaps, ranked

Ranked by Jase's plan order: hardware learning first, the channel second, Kickstarter third.

1. **Firmware.** An AI-integrated product needs firmware, and Geniotek has no firmware engineer. First step: add a firmware section to the hardware `AGENTS.md` template in `hardware-pc-setup.md` (build, flash, serial test, commit per step), then one blink-and-sensor task on a dev board in Antigravity.
2. **Hardware design review.** Agents now edit KiCad files, and nothing checks the result beyond ERC and DRC. First step: a thin `hardware-reviewer` role, read-only, that reads `kicad-cli` reports and the BOM against a DFM checklist; it starts in this repo as plain markdown Antigravity can read.
3. **Product requirements and AI architecture.** No template ties device, firmware and cloud AI into one plan. First step: reuse dev-team `architect` with a hardware PRD template, using Neo's H1 as the worked example.
4. **Learning path for AI in hardware.** The plan starts with learning, and the training app has no hardware or AI unit. First step: one unit built from `hardware-pc-setup.md` and the first board task, through the app's own content loop.
5. **Media team merged and working.** The channel cannot run without it. First step: finish `claude/media-team`, then script one episode from a real product repo's Forge.
6. **Channel calendar and analytics.** Nothing plans posts or reads YouTube and Instagram numbers for the new channel. First step: reuse `small-business:social-content-engine` for the calendar and `marketing:performance-report` for a weekly read through Composio.
7. **Audience capture.** A Kickstarter launch needs an email list built months ahead, and Geniotek's Academy captures none today. First step: a capture form on the channel's landing page and `marketing:email-sequence` for the welcome series.
8. **Kickstarter campaign.** Nothing filled in yet covers the page, reward tiers, pre-launch or backer updates. First step: lift Grids Lab's `campaign-strategist` role and launch-plan skeleton into a shared role, fill it with `marketing:campaign-plan` and a page mock from `designer`; add more roles only after the channel has an audience.
9. **Product certification.** Radio, battery and safety marks decide the launch date and cost. First step: `operations:compliance-tracking` on the chosen product's markets, once its PRD exists.
10. **Kickstarter costing and fulfillment.** Reward prices need landed cost, tooling and shipping before launch. First step: run the Landed Cost Model on the product's BOM, and use the OPINE `logistics` agent's method for fulfillment.
11. **Finance numbers and a connected ledger.** Cash, burn and runway have been open since September, so no agent can answer "can we afford this". First step: connect the ledger through Composio and run `small-business:business-pulse` monthly.
12. **Automation health across businesses.** Scheduled jobs can fail silently, as OPINE's analyst did for weeks. First step: extend Neo's M3 digest to read each repo's routine list and flag a missed run.

## Rules that apply everywhere

Every autonomous team follows the rules of the repo it works in. These are the homes; read them, do not copy them.

- **Money, sending, publishing and live data wait for the owner's go:** `../AGENTS.md` § Action tiers; geniotek-os: `AGENTS.md` § Guardrails; opine-os: `AGENTS.md` § Guardrails; os-flow: `AGENTS.md` § Cloud sessions (Action tiers); dev-team's merge rule in `../README.md` § The dev team.
- **Hardware orders are the owner's:** the hardware `AGENTS.md` template in `hardware-pc-setup.md` §3.
- **Credentials move through Composio, never pasted:** `../MEMORY.md` (2026-11-26); geniotek-os: `AGENTS.md` § Connectors.
- **Likeness and consent:** the media-team roles (`plugins/media-team/agents/motion-designer.md` and `media-reviewer.md`, branch `claude/media-team`); minors in creator work, opine-os: `agents/marketing-strategist/Collab Outreach Agent/AGENTS.md`.
- **Claims and signed documents:** opine-os: `MEMORY.md` § CLAIMS; geniotek-os: `AGENTS.md` § Guardrails (signed documents carry agreed facts only).
- **Business knowledge stays in its own repo and is linked:** `../AGENTS.md` § Repo rules.
