"use client";

import { useMemo, useSyncExternalStore } from "react";

/**
 * Cookie consent, stored in a first-party cookie so the choice survives
 * visits. Analytics is opt-in for every visitor, worldwide (GDPR / UK GDPR /
 * ePrivacy, India's DPDP Act, Brazil's LGPD and others all expect a clear
 * choice before non-essential cookies are set). A browser Global Privacy
 * Control signal counts as "reject" (California CPRA, Colorado CPA).
 */

export const CONSENT_COOKIE = "pot_consent";
/** Bump when the categories or the policy change materially: everyone is asked again. */
export const CONSENT_VERSION = 1;
const MAX_AGE_SECONDS = 60 * 60 * 24 * 365; // re-ask after 12 months
export const CONSENT_EVENT = "pot-consent-change";
export const OPEN_SETTINGS_EVENT = "pot-open-cookie-settings";

export interface ConsentState {
  v: number;
  /** Google Analytics (statistics). The only non-essential category the site uses. */
  analytics: boolean;
  /** When the choice was made (ISO), kept as a record of consent. */
  at: string;
  /** Random id so a choice can be referred to if a visitor asks about it. */
  id: string;
  /** How the choice was made. */
  method: "accept-all" | "reject-all" | "custom" | "gpc";
}

declare global {
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

function rawConsentCookie(): string {
  return (
    document.cookie
      .split("; ")
      .find((c) => c.startsWith(`${CONSENT_COOKIE}=`))
      ?.slice(CONSENT_COOKIE.length + 1) ?? ""
  );
}

function parseConsent(raw: string): ConsentState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as ConsentState;
    if (parsed.v !== CONSENT_VERSION || typeof parsed.analytics !== "boolean") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function readConsent(): ConsentState | null {
  if (typeof document === "undefined") return null;
  return parseConsent(rawConsentCookie());
}

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_EVENT, onChange);
}

/**
 * The visitor's current choice: undefined while rendering on the server (not
 * known yet), null when no choice has been made, otherwise the stored choice.
 */
export function useConsent(): ConsentState | null | undefined {
  const raw = useSyncExternalStore<string | undefined>(subscribe, rawConsentCookie, () => undefined);
  return useMemo(() => (raw === undefined ? undefined : parseConsent(raw)), [raw]);
}

export function saveConsent(analytics: boolean, method: ConsentState["method"]): ConsentState {
  const state: ConsentState = {
    v: CONSENT_VERSION,
    analytics,
    at: new Date().toISOString(),
    id: crypto.randomUUID(),
    method,
  };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(state))}; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;
  applyAnalyticsChoice(analytics);
  window.dispatchEvent(new CustomEvent<ConsentState>(CONSENT_EVENT, { detail: state }));
  return state;
}

/** Tells an already-loaded Google Analytics about a changed choice; on withdrawal stops it and deletes its cookies. */
function applyAnalyticsChoice(granted: boolean) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (gaId) (window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = !granted;
  const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
  if (!granted) clearAnalyticsCookies();
}

export function hasGlobalPrivacyControl(): boolean {
  return typeof navigator !== "undefined" && navigator.globalPrivacyControl === true;
}

/** Removes Google Analytics cookies (_ga, _ga_XXXX, _gid, _gat…) for this host and its parent domain. */
export function clearAnalyticsCookies() {
  const names = document.cookie
    .split("; ")
    .map((c) => c.split("=")[0])
    .filter((n) => /^_ga($|_)|^_gid$|^_gat/.test(n));
  const host = location.hostname;
  const parts = host.split(".");
  const domains = ["", host, ...parts.map((_, i) => "." + parts.slice(i).join(".")).filter((d) => d.split(".").length > 2)];
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ""}`;
    }
  }
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
