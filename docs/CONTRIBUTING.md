# Contributing

Read docs/RULES.md first. It is short and every rule in it is checkable.

## Setup

    pnpm install      installs dependencies and the git hooks
    pnpm dev:backend  starts Convex (keep it running)
    pnpm dev          starts the app

## What the git hooks do

- pre-commit: lints and formats only the files you changed.
- commit-msg: checks the message looks like "type: short summary".
- pre-push: runs the type-check and tests, so broken code never reaches GitHub.

If a hook blocks you, fix the problem. Do not skip hooks.

## Commits

One commit per finished addition. Types: feat, fix, chore, docs, test,
refactor, style, ci, perf.

## Before you open a pull request

Tick every box in the pull request template.
