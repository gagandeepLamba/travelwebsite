import Link from "next/link";
import { cn } from "@/lib/utils";

/** The notice shown where personal data is collected (GDPR art. 13, DPDP s. 5). */
export function PrivacyNote({ className, newsletter = false }: { className?: string; newsletter?: boolean }) {
  return (
    <p className={cn("text-xs text-muted-foreground", className)}>
      {newsletter
        ? "We'll only send travel updates; unsubscribe anytime. "
        : "We use your details only to reply about your trip. No spam. "}
      See our{" "}
      <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground">
        Privacy Policy
      </Link>
      .
    </p>
  );
}
