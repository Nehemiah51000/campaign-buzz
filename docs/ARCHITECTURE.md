# Architecture

## Principles

1. Feature folders. Each feature owns its components, hooks, store and types.
2. Thin pages. Files in app only wire routes to feature components.
3. Components never call the backend directly. They use a feature hook; the
   hook calls the data layer. This is what lets us add offline support later
   without rewriting screens.
4. Adapters for outside services (SMS, routing, place search, maps, local
   storage, data). Each lives in lib behind a small interface, so a provider
   can be swapped by editing one file.
5. Shared client state lives in small stores in stores.

## Design tokens

- app/globals.css (the @theme block) is the single source of truth for colour,
  type, radius, shadow, touch size and motion. Values come from the Figma
  Foundations and Motion boards.
- Components use token utilities (bg-primary, text-heading, rounded-card). No
  raw hex or pixel values.
- config/tokens.ts mirrors only what JavaScript needs (map colours, animation
  timings). A test fails if it drifts from globals.css.
- Success and warning colours are for fills and icons, not small text on light
  backgrounds (contrast is below 4.5:1). Gold is an accent only.
- /dev/tokens shows every token while developing and is a 404 in production.

## Keeping database calls cheap

Convex cost grows with usage, so:

- Index every query and paginate lists.
- Keep running totals (for example the amount spent) instead of summing on read.
- Subscribe only to data that is on screen.
- Batch writes; never write on every keystroke.

## Money, stock and messages

Store these as append-only events with a client-generated ID. This avoids
conflicts when offline sync arrives in Phase 2.

## Comments

- Every file starts with a short comment saying what it is for.
- Public functions have a TSDoc comment.
- Comment the why, not the what.

## Testing

Vitest for logic that must not break: limit percentages and alerts, the 20
percent single-source rule, fuel and convoy maths.

## Commits

Conventional style, one commit per finished addition:
feat:, fix:, chore:, docs:, test:, refactor:
