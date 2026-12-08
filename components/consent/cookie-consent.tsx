"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  OPEN_SETTINGS_EVENT,
  hasGlobalPrivacyControl,
  readConsent,
  saveConsent,
  useConsent,
  type ConsentState,
} from "@/lib/consent";

/**
 * Cookie banner and preferences. "Accept all", "Reject all" and "Customize"
 * are equally prominent, nothing non-essential runs before a choice, and the
 * footer's "Cookie settings" link reopens the preferences at any time.
 */
export function CookieConsent() {
  const consent = useConsent();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const gpc = consent === null && hasGlobalPrivacyControl();
  // undefined = still on the server; null = no choice yet.
  const banner = consent === null && !gpc;

  useEffect(() => {
    // The browser has already said "don't track me": honour it without asking.
    if (gpc) saveConsent(false, "gpc");
  }, [gpc]);

  useEffect(() => {
    const open = () => {
      setAnalytics(readConsent()?.analytics ?? false);
      setSettingsOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  function choose(value: boolean, method: ConsentState["method"]) {
    saveConsent(value, method);
    setAnalytics(value);
    setSettingsOpen(false);
  }

  return (
    <>
      {banner && !settingsOpen && (
        <div
          role="region"
          aria-label="Cookie consent"
          data-cookie-banner
          className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-background/98 p-4 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-md sm:rounded-2xl sm:border"
        >
          <div className="flex items-start gap-3">
            <Cookie className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div className="text-sm">
              <p className="font-semibold text-foreground">We value your privacy</p>
              <p className="mt-1 text-muted-foreground">
                We use essential cookies to run this site. With your permission we&apos;d also use Google Analytics
                cookies to understand how visitors use it. We don&apos;t use advertising cookies or sell your data.{" "}
                <Link href="/cookies" className="text-primary underline underline-offset-2">
                  Cookie Policy
                </Link>
              </p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Button variant="outline" size="sm" onClick={() => { setAnalytics(false); setSettingsOpen(true); }}>
              Customize
            </Button>
            <Button variant="outline" size="sm" onClick={() => choose(false, "reject-all")}>
              Reject all
            </Button>
            <Button variant="outline" size="sm" onClick={() => choose(true, "accept-all")}>
              Accept all
            </Button>
          </div>
        </div>
      )}

      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg">Cookie settings</DialogTitle>
            <DialogDescription>
              Choose which cookies we may use. You can change this at any time from &ldquo;Cookie settings&rdquo; in the
              footer. See our{" "}
              <Link href="/cookies" className="text-primary underline underline-offset-2" onClick={() => setSettingsOpen(false)}>
                Cookie Policy
              </Link>{" "}
              for the full list.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            <CategoryRow
              title="Strictly necessary"
              description="Keep the site working and secure, and remember your cookie choice and whether you've already seen our enquiry popup. Always on."
              checked
              disabled
            />
            <CategoryRow
              title="Analytics"
              description="Google Analytics counts visits and shows which pages are popular, so we can improve the site. Off unless you turn it on."
              checked={analytics}
              onChange={setAnalytics}
            />
          </div>

          <DialogFooter className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Button variant="outline" onClick={() => choose(false, "reject-all")}>
              Reject all
            </Button>
            <Button variant="outline" onClick={() => choose(true, "accept-all")}>
              Accept all
            </Button>
            <Button className="col-span-2 sm:col-span-1" onClick={() => choose(analytics, "custom")}>
              Save choices
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function CategoryRow({
  title,
  description,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}) {
  const id = `cookie-${title.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-border p-3">
      <div>
        <label htmlFor={id} className="text-sm font-semibold text-foreground">
          {title}
        </label>
        <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
          checked ? "bg-primary" : "bg-muted-foreground/30"
        }`}
      >
        <span
          className={`inline-block size-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5.5" : "translate-x-0.5"}`}
        />
        <span className="sr-only">{checked ? "On" : "Off"}</span>
      </button>
    </div>
  );
}
