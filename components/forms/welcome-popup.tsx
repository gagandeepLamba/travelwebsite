"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { welcomePopupSchema, type WelcomePopupInput } from "@/lib/validations/inquiry";
import { trackEvent } from "@/lib/analytics";
import { CONSENT_EVENT, readConsent } from "@/lib/consent";
import { Honeypot, honeypotValue } from "@/components/forms/honeypot";
import { PrivacyNote } from "@/components/forms/privacy-note";

const SHOW_DELAY_MS = 4000;
const SEEN_KEY = "pot-welcome-popup-seen"; // sessionStorage: once per visit
const ENQUIRED_KEY = "pot-enquired"; // localStorage: never again after an enquiry
const SKIP_PATHS = ["/contact"];

/** A short enquiry form that opens a few seconds after the page loads. */
export function WelcomePopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<WelcomePopupInput>({ resolver: zodResolver(welcomePopupSchema) });

  useEffect(() => {
    if (document.getElementById("enquiry") || SKIP_PATHS.some((p) => pathname?.startsWith(p))) return;
    try {
      if (sessionStorage.getItem(SEEN_KEY) || localStorage.getItem(ENQUIRED_KEY)) return;
    } catch {
      return;
    }
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      if (timer) return;
      timer = setTimeout(() => {
        if (document.getElementById("enquiry")) return;
        setOpen(true);
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {}
        trackEvent("welcome_popup_shown");
      }, SHOW_DELAY_MS);
    };
    // Don't stack the popup on top of the cookie banner: wait for a choice first.
    if (readConsent()) start();
    window.addEventListener(CONSENT_EVENT, start);
    return () => {
      window.removeEventListener(CONSENT_EVENT, start);
      if (timer) clearTimeout(timer);
    };
  }, [pathname]);

  async function onSubmit(data: WelcomePopupInput, event?: React.BaseSyntheticEvent) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "welcome-popup", website: honeypotValue(event) }),
      });
      if (!res.ok) throw new Error("Request failed");
      trackEvent("generate_lead", { form: "welcome_popup" });
      try {
        localStorage.setItem(ENQUIRED_KEY, "1");
      } catch {}
      toast.success("Thanks! A travel expert will get back to you shortly.");
      reset();
      setOpen(false);
    } catch {
      toast.error("Something went wrong. Please try again or WhatsApp us.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Planning a trip?</DialogTitle>
          <DialogDescription>
            Leave your details and a travel expert will call you back with ideas and a free quote.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-3">
          <Honeypot />
          <PopupField id="wp-name" label="Full name" error={errors.name?.message}>
            <Input id="wp-name" {...register("name")} placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} />
          </PopupField>
          <PopupField id="wp-phone" label="Phone / WhatsApp" error={errors.phone?.message}>
            <Input id="wp-phone" {...register("phone")} type="tel" placeholder="+91 98765 43210" autoComplete="tel" aria-invalid={!!errors.phone} />
          </PopupField>
          <PopupField id="wp-email" label="Email" error={errors.email?.message}>
            <Input id="wp-email" {...register("email")} type="email" placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} />
          </PopupField>
          <PopupField id="wp-destination" label="Where would you like to go? (optional)" error={errors.destination?.message}>
            <Input id="wp-destination" {...register("destination")} placeholder="e.g. Kerala, Dubai, Golden Triangle" />
          </PopupField>

          <Button type="submit" size="lg" disabled={submitting} className="mt-1 rounded-full">
            {submitting ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
            Get a free quote
          </Button>
          <PrivacyNote className="text-center" />
        </form>
      </DialogContent>
    </Dialog>
  );
}

function PopupField({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <Label htmlFor={id} className="mb-1.5">
        {label}
      </Label>
      {children}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
