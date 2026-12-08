import type { BaseSyntheticEvent } from "react";

/**
 * Hidden "website" field. People never see it; spam bots that fill every input
 * do, and the API quietly drops those submissions (lib/server/request-guard.ts).
 */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** Reads the honeypot value from the submit event's form. */
export function honeypotValue(event?: BaseSyntheticEvent): string | undefined {
  const form = event?.target;
  if (!(form instanceof HTMLFormElement)) return undefined;
  const value = new FormData(form).get("website");
  return typeof value === "string" && value ? value : undefined;
}
