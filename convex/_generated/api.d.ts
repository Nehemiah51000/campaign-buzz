/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as auth from "../auth.js";
import type * as lib_access from "../lib/access.js";
import type * as lib_email from "../lib/email.js";
import type * as lib_env from "../lib/env.js";
import type * as lib_log from "../lib/log.js";
import type * as lib_phone from "../lib/phone.js";
import type * as lib_sms_consoleSms from "../lib/sms/consoleSms.js";
import type * as lib_sms_getSmsAdapter from "../lib/sms/getSmsAdapter.js";
import type * as lib_sms_smsAdapter from "../lib/sms/smsAdapter.js";
import type * as pilotAccess from "../pilotAccess.js";
import type * as system from "../system.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  auth: typeof auth;
  "lib/access": typeof lib_access;
  "lib/email": typeof lib_email;
  "lib/env": typeof lib_env;
  "lib/log": typeof lib_log;
  "lib/phone": typeof lib_phone;
  "lib/sms/consoleSms": typeof lib_sms_consoleSms;
  "lib/sms/getSmsAdapter": typeof lib_sms_getSmsAdapter;
  "lib/sms/smsAdapter": typeof lib_sms_smsAdapter;
  pilotAccess: typeof pilotAccess;
  system: typeof system;
  users: typeof users;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  auth: import("@convex-dev/auth/_generated/component.js").ComponentApi<"auth">;
  authGoogle: import("@convex-dev/auth/components/google/_generated/component.js").ComponentApi<"authGoogle">;
};
