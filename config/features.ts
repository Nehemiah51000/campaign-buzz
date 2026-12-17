/**
 * Feature switches.
 *
 * Why this exists: modules are built one at a time. A feature that is designed
 * but not finished stays switched off here, so its code can be merged early
 * without showing half-built screens to users.
 *
 * Rule: turn a switch on only when the feature is finished and tested.
 */
export const features = {
  // Phase 1 (switch each one on as it ships)
  signIn: false,
  onboarding: false,
  home: false,
  money: false,
  trips: false,
  tasks: false,
  team: false,
  notifications: false,
  settings: false,

  // Designed already, hidden in Phase 1
  approvals: false,
  stock: false,
  chat: false,
  volunteers: false,
  aiPlanner: false,

  // Phase 2
  offlineSync: false,
  smsAlerts: false,
  pinUnlock: false,
  fingerprintUnlock: false,
  passwordSignIn: false,
} as const;

export type FeatureKey = keyof typeof features;

/** Returns true when the given feature is switched on. */
export function isEnabled(key: FeatureKey): boolean {
  return features[key];
}
