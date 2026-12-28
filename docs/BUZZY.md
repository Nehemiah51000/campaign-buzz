# Buzzy usage guide

Buzzy is Campaign Buzz's helper. She adds warmth, never noise.

## Rules

- At most one Buzzy per screen. Never covering content or a button.
- The words always carry the meaning. Her picture is decoration (empty alt text).
- Never in jokes about money, the legal limit or errors that cost the user.
- No looping animation, no sound. A pose change is an instant swap.
- Politically neutral: no costumes that echo a party.

## Poses

| Pose | Use |
| --- | --- |
| wave | Welcome, first sign-in |
| peek | Waiting or invite-only, short empty lists (flush with the left edge) |
| think | AI planner thinking, helpful tips |
| carry-honey | Loading and progress: signing in, uploads, sync |
| point | Next to a tip or info tab, onboarding hints |
| cheer | One-time wins: campaign created, first expense, first shared trip |
| sad | Errors that need action |
| half-smile | Warnings, cancelled or expired actions, recovering after an error |
| smile | Success after recovery, signed-in screens |
| nap | Offline |
| compass | Empty Trips, page not found |
| coin | Empty Money |

## Adding a pose

1. Put the WebP file in public/buzzy/ (target under 20 KB).
2. Add its name and size to components/ui/buzzy-poses.ts.
3. Run the tests. One checks that the file exists and stays small.
