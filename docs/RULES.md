# Rule book

Every rule here is checkable. When a rule is wrong, change it here first.

## 1. Workflow

- One feature at a time, one step at a time, one phase at a time.
- One commit per finished addition, in conventional style:
  feat, fix, chore, docs, test, refactor.
- Unfinished features stay switched off in config/features.ts.
- A new dependency needs a one-line note in the commit or PR: why, size,
  maintenance. Prefer built-ins and a few lines of our own code over a library.

## 2. Code

- TypeScript strict. No `any`; use `unknown` and narrow it.
- Feature folders. Component -> hook -> data layer. Components never call
  Convex directly.
- One component per file. File names kebab-case, components PascalCase,
  hooks `useThing`, stores `useThingStore`.
- Keep files under about 200 lines. Split when a file does two jobs.
- No barrel (index.ts) re-exports across big folders; they can pull unused
  code into bundles.
- Money is whole shillings stored as integers. Never use decimals for money.
  Format only at display. Fuel and distance maths live in one tested module.
- Dates are stored in UTC and shown in East Africa Time.
- User-facing text lives in one strings file per feature (English now), so
  Swahili later is a translation job and not a rewrite.
- Comments: a short header on every file, TSDoc on public functions, explain
  the why and not the what.

## 3. Data, security and cost

- Every Convex function validates its input and checks the caller's campaign
  membership and role. Never trust the client.
- Secrets never go in client code. Only NEXT*PUBLIC* variables are public.
  Keep .env files out of git.
- SMS codes: expiry, resend limits and attempt limits.
- Database calls: index every query, paginate lists, keep running totals,
  subscribe only to what is on screen, batch writes.
- Outside services sit behind adapters in lib/.

## 4. Mobile first and responsive

- Design and build at 360 px wide first, then scale up. Test every screen at
  360, 390 and a desktop width.
- Touch targets are at least 48 by 48 px.
- Use design tokens for colour, type and spacing. No raw hex or pixel values
  in components.
- No horizontal scrolling at 360 px. Tablet layouts follow the Figma designs.

## 5. Bundle size and low bandwidth

Proposed budgets (first-load JavaScript, gzipped). Fix the real numbers after
the first build gives us a baseline:

- Sign-in and onboarding: 120 KB
- Main app screens (Home, Money, Tasks): 200 KB
- Heavy libraries (maps) load only on their own screen, with their own budget,
  and never in the first load.

Rules:

- CI fails a pull request that goes over budget (added once a baseline exists).
- No heavy library for something we can write in a few lines.
- Images are sized for the screen, served in modern formats with fallbacks,
  loaded lazily, with placeholders so the layout does not jump.
- Receipt photos are compressed on the phone before upload.
- Everyone gets the same features. Slow connections get lighter images and
  clear loading states, not fewer features.
- Large downloads (map packs) happen only when the user asks, with the size
  shown, ideally on Wi-Fi.

## 6. Accessibility

- WCAG 2.2 AA throughout.
- An automated accessibility check runs in CI. Automated checks catch only
  part of the problems, so each new flow also gets a manual keyboard pass and a
  screen-reader (TalkBack) pass.
- Meaning is never shown by colour alone. Focus is always visible. Every input
  has a label and errors are linked to their fields. Text scales to 200 percent.
- Anything that moves by itself can be paused, respects the reduced-motion
  setting, and announces changes through a live region. If a carousel is ever
  added, it needs previous and next controls too.

## 7. Browsers

- An explicit browserslist in package.json: the last two versions of Chrome,
  Edge, Firefox, Safari, Chrome for Android, iOS Safari and Samsung Internet.
  Add a version floor once we know the pilot users' phones.
- Next.js compiles syntax for the target. For APIs, eslint-plugin-compat flags
  anything the target cannot run. CI builds against the target.
- Check each feature on a real low-end Android phone.

## 8. Interaction

- Every tap gives visible feedback straight away (a pressed state).
- Writes appear instantly and settle quietly. Failures show a clear retry.
- Every screen has loading (skeleton), empty, error and offline states.
- Destructive actions confirm or offer Undo.
- Forms validate as the user goes and never lose what was typed.
- Motion follows the Figma Motion board, stays short, and honours
  reduced motion.
- Sheets and dialogs move focus in and return it on close.

## 9. Testing

- Vitest for logic that must not break: limit percentages and alerts, the 20
  percent single-source rule, fuel and convoy maths, permission checks.
- Each feature gets a manual check at 360 px on a low-end Android phone.

## 10. CI/CD

On every push and pull request: install (pnpm, frozen lockfile), lint,
type-check, test, build.

Added when the first matching screen exists:

- bundle-size check against the budgets
- accessibility check on every page
- slow-connection performance check (a warning first, blocking later)

Deploy: Vercel preview per pull request; production from main.

## 11. Definition of done

A feature is done when:

- It works at 360, 390 and desktop width.
- Loading, empty, error and offline states exist.
- Logic has Vitest tests.
- It passes keyboard and screen-reader checks.
- It is inside the bundle budget.
- Files are commented and docs are updated.
- Its switch in config/features.ts is on, and the commit is pushed.
