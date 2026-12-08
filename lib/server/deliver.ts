import { NextResponse } from "next/server";
import { sendLeadEmail } from "@/lib/server/email";

/**
 * Emails a form submission to the team and turns the outcome into the API
 * response. In production a failed or unconfigured send returns an error, so
 * the visitor sees "please try again or WhatsApp us" instead of a false
 * success while the enquiry goes nowhere.
 */
export async function deliver(source: string, payload: Record<string, unknown>) {
  try {
    const sent = await sendLeadEmail(source, payload);
    if (!sent && process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Email delivery is not configured" }, { status: 503 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(`deliver(${source}): email send failed`, error);
    return NextResponse.json({ error: "Could not send your request" }, { status: 502 });
  }
}
