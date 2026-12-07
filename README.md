# Lumen Power — Ops Console

A working prototype of the **service layer for commercial solar installers**: telemetry alerts → triage → technician dispatch → contract renewals.

Built as a single static page. No build step, no dependencies, no backend.

![Dark mode](preview-dark.png)

![Contracts](preview-contracts.png)

![Light mode](preview-light.png)

---

## The problem

A commercial solar installer in Lagos runs 200–800 sites — clinics, pharmacies, estates, cold rooms — against unreliable grid power. Today the operation lives in WhatsApp, Excel and memory:

- faults are discovered when the customer calls, angry
- a technician is sent blind, without the right part, and makes a second trip
- maintenance contracts expire unnoticed

The monitoring layer is largely commoditised (Victron VRM, SolarMAN, Growatt ShinePhone all show voltage and fault codes). **The unowned layer is the service operation** — who is dispatched, with which part, against which SLA, and did the contract renew.

This prototype tests that workflow before any of the hard parts (telemetry ingestion, fault detection, multi-tenancy) get built.

## What's in it

**Triage queue**
- severity ordering, issue-type icons (battery, inverter, comms, PV, load, thermal, grid, firmware)
- SLA state in plain language — `breached 2.4h ago` / `2.9h left`, never a bare minus sign
- search across site, area and issue; chips for Critical / Battery / Comms / PV / Thermal
- tabs for Open / Dispatched / All, with live counts

**Alert detail**
- the triggering metric in its own unit (V, kW, %, °C, min, h/day) with a Y-axis and hover tooltip
- probable cause written the way an engineer would say it
- parts requirement and stock position

**Dispatch**
- technicians ranked by proximity, certification and whether they actually have the part in the van
- dispatch confirmation, job card, part reservation, stock decrement
- KPIs update immediately; the alert leaves the open queue

**Contracts and renewals**
- every site's AMC: annual value, term, SLA, account owner, expiry in plain days
- status derived from the calendar — active, due ≤30d, lapsed — never hand-maintained
- **renewal brief**: a paragraph generated from the last 12 months of service data (alerts handled, resolved remotely, average response, uptime) — the argument for renewing, written for you
- reminders, call logging, mark renewed (extends the term, applies an uplift) or mark lost
- revenue at risk rolls up into the header KPI

**Chrome**
- light/dark, clickable KPI drill-downs, keyboard `/` to search, `Esc` to close
- state persists in `localStorage`

## Run it

```
open index.html
```

That's the whole install.

## What is simulated

Everything in the data layer. Ten Lagos sites, ten alerts, four technicians and a parts store are hand-authored seed data at the top of the file.

**The diagnoses are written by hand, not generated.** That is deliberate: the point of this build is to put a realistic queue in front of a real installer and watch where the workflow breaks. If the operator says "it is never that clear", that is the finding.

There is no backend, no auth, no real telemetry and no multi-tenancy yet.

## Roadmap

1. ~~Contracts and renewals view — expiry, reminder queue, renewal pipeline~~ (done)
2. One real telemetry adapter (Victron VRM or SolarMAN Business), starting read-only
3. Multi-tenant backend, role separation (owner / dispatcher / technician)
4. Technician mobile view that works offline and syncs on reconnect
5. Detection: start with deterministic rules on high-signal faults, not ML

## Stack

One HTML file. Vanilla JS, inline SVG icon sprite, CSS custom properties for theming. Nothing to install, nothing to bundle.

---

Built by **Gracious**.
