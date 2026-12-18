"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  quickInquirySchema,
  type QuickInquiryInput,
} from "@/lib/validations/inquiry";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { Honeypot, honeypotValue } from "@/components/forms/honeypot";
import { PrivacyNote } from "@/components/forms/privacy-note";

export function QuickInquiryForm({ className, tour, service = tour ? "package" : undefined }: {
  className?: string;
  tour?: string;
  service?: QuickInquiryInput["service"];
}) {
  const flight = service === "flight";
  const hotel = service === "hotel";
  const heading = flight ? "Request a flight quote" : hotel ? "Check hotel rates" : tour ? "Enquire about this package" : "Request a trip quote";
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuickInquiryInput>({ resolver: zodResolver(quickInquirySchema), defaultValues: { service, tour } });

  async function onSubmit(data: QuickInquiryInput, event?: React.BaseSyntheticEvent) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "quick-inquiry", website: honeypotValue(event) }),
      });
      if (!res.ok) throw new Error("Request failed");
      trackEvent("generate_lead", { form: service ?? "quick_inquiry", package_name: tour });
      toast.success("Thanks! Our travel expert will call you shortly.");
      reset();
    } catch {
      toast.error("Something went wrong. Please try again or WhatsApp us.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      id="enquiry"
      noValidate
      // Declarative WebMCP: lets in-browser agents recognise this form.
      {...{
        toolname: "quick_trip_enquiry",
        tooldescription: heading,
      }}
      className={cn(
        "relative scroll-mt-24 grid grid-cols-1 gap-4 rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:grid-cols-2 sm:p-8",
        className
      )}
    >
      <Honeypot />
      <div className="sm:col-span-2">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          {heading}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {tour ?? "A travel planner will contact you with options. Sending this request does not confirm a booking."}
        </p>
      </div>

      <Field id="qi-name" label="Full name" error={errors.name?.message}>
        <Input
          id="qi-name"
          {...register("name")}
          placeholder="Ananya Sharma"
          aria-invalid={!!errors.name}
        />
      </Field>

      <Field id="qi-email" label="Email" error={errors.email?.message}>
        <Input
          id="qi-email"
          {...register("email")}
          type="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
        />
      </Field>

      <Field id="qi-phone" label="Phone / WhatsApp" error={errors.phone?.message}>
        <Input
          id="qi-phone"
          type="tel"
          {...register("phone")}
          placeholder="+91 98765 43210"
          aria-invalid={!!errors.phone}
        />
      </Field>

      {flight && (
        <Field id="origin" label="From" error={errors.origin?.message}>
          <Input id="origin" {...register("origin")} placeholder="City or airport" />
        </Field>
      )}
      {(flight || hotel) && (
        <Field id="destination" label={hotel ? "City or area" : "To"} error={errors.destination?.message}>
          <Input id="destination" {...register("destination")} placeholder={hotel ? "e.g. South Goa" : "City or airport"} />
        </Field>
      )}
      <Field id="qi-date" label={flight ? "Departure" : hotel ? "Check-in" : "Preferred date (optional)"} error={errors.travelDate?.message}>
        <Input id="qi-date" {...register("travelDate")} type="date" />
      </Field>
      {(flight || hotel) && (
        <Field id="endDate" label={hotel ? "Check-out" : "Return (optional)"} error={errors.endDate?.message}>
          <Input id="endDate" {...register("endDate")} type="date" />
        </Field>
      )}
      {hotel && (
        <Field id="rooms" label="Rooms" error={errors.rooms?.message}>
          <Input id="rooms" {...register("rooms")} type="number" min="1" placeholder="1" />
        </Field>
      )}
      {!service && <Field id="qi-days" label="Days (optional)" error={errors.days?.message}>
        <Input id="qi-days" {...register("days")} placeholder="e.g. 6" inputMode="numeric" />
      </Field>}

      <Field id="qi-persons" label={hotel ? "Guests" : flight ? "Passengers" : "Travellers"} error={errors.persons?.message}>
        <Input id="qi-persons" {...register("persons")} placeholder="e.g. 2" inputMode="numeric" />
      </Field>

      <div className="sm:col-span-2">
        <Label htmlFor="comments" className="mb-1.5">
          {flight ? "Cabin, baggage and passenger ages" : hotel ? "Room type, meal plan and nightly budget" : "Trip preferences"} (optional)
        </Label>
        <Textarea
          id="comments"
          {...register("comments")}
          rows={3}
          placeholder={flight ? "Economy, two adults, one checked bag" : hotel ? "Double room with breakfast" : "Destinations, budget or requests"}
        />
        {errors.comments && (
          <p className="mt-1 text-xs text-destructive">{errors.comments.message}</p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={submitting} className="sm:col-span-2 rounded-full">
        {submitting ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Send className="size-4" />
        )}
        {submitting ? "Sending..." : "Send enquiry"}
      </Button>
      <PrivacyNote className="sm:col-span-2 text-center" />
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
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
