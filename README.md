# Campaign Buzz

A phone-first app that helps county-level candidates in Kenya run their campaign
from one place: spending against the legal limit, trips with fuel costs, and
team coordination.

Pilot counties: Nairobi and Uasin Gishu. Highest seat for now: Governor.

## Status

Phase 1 (prototype) is in build, one feature at a time.
Order: foundation, sign-in, onboarding, Home, Money, Trips, then Tasks, Team,
Notifications and Settings.

## Tech

- Next.js (TypeScript, App Router, Tailwind)
- Convex (backend), added in the sign-in step
- Vitest (tests)
- GitHub Actions (CI/CD), Vercel (deploys)

## Getting started

    npm install
    npm run dev

Open http://localhost:3000.

## Project structure

    src/app          Routes only (keep pages thin)
    src/config       App constants and feature switches
    src/features     One folder per feature (components, hooks, store, types)
    src/components   Shared UI built from the design system
    src/lib          Adapters for outside services
    src/stores       Shared client state
    src/hooks        Shared hooks
    docs             Architecture, contributing and user guides

## How we work

- One feature at a time, one step at a time, one phase at a time.
- Small commits, one per finished addition (see docs/ARCHITECTURE.md).
- Features that are not ready stay off in src/config/features.ts.

## Documentation

- docs/ARCHITECTURE.md: how the code is organised and why
