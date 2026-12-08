"use client";

import { openCookieSettings } from "@/lib/consent";

/** Footer link that reopens the cookie preferences, so consent can be withdrawn as easily as it was given. */
export function CookieSettingsLink() {
  return (
    <button type="button" onClick={openCookieSettings} className="underline underline-offset-2 hover:text-foreground">
      Cookie settings · Your privacy choices
    </button>
  );
}
