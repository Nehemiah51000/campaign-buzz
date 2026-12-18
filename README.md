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
- pnpm (package manager)
- Convex (backend), added in the sign-in step
- Vitest (tests)
- GitHub Actions (CI/CD), Vercel (deploys)

## Getting started

    pnpm install
    pnpm dev

Open http://localhost:3000.

## Scripts

    pnpm dev          Start the dev server
    pnpm lint         Check code style
    pnpm typecheck    Check types
    pnpm test         Run the tests once
    pnpm test:watch   Run the tests on every save
    pnpm build        Production build

## Project structure

    app            Routes only (keep pages thin)
    config         App constants and feature switches
    features       One folder per feature (components, hooks, store, types)
    components     Shared UI built from the design system
    lib            Adapters for outside services
    stores         Shared client state
    hooks          Shared hooks
    docs           Architecture, contributing and user guides

## How we work

- One feature at a time, one step at a time, one phase at a time.
- Small commits, one per finished addition (see docs/ARCHITECTURE.md).
- Features that are not ready stay off in config/features.ts.

## Documentation

- docs/ARCHITECTURE.md: how the code is organised and why
- docs/RULES.md: the rule book (code, performance, accessibility, interaction)
