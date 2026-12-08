import nodemailer, { type Transporter } from "nodemailer";

/**
 * Form notifications over SMTP (nodemailer).
 *
 * Required env vars: SMTP_HOST, SMTP_USER, SMTP_PASS.
 * Optional: SMTP_PORT (default 465), SMTP_SECURE (default true for 465),
 * SMTP_FROM (defaults to SMTP_USER), LEAD_NOTIFICATION_EMAIL (comma-separated).
 */
const DEFAULT_RECIPIENTS = ["info@planourtravel.com", "enquiry@planourtravel.com"];

const recipients = (process.env.LEAD_NOTIFICATION_EMAIL ?? "")
  .split(",")
  .map((r) => r.trim())
  .filter(Boolean);
const TO = recipients.length > 0 ? recipients : DEFAULT_RECIPIENTS;

let transporter: Transporter | null | undefined;

function getTransporter(): Transporter | null {
  if (transporter !== undefined) return transporter;
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    transporter = null;
    return transporter;
  }
  const port = Number(process.env.SMTP_PORT || 465);
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

export function isEmailConfigured(): boolean {
  return getTransporter() !== null;
}

const sourceLabels: Record<string, string> = {
  "quick-inquiry": "Quick enquiry",
  "trip-planner": "Trip planner",
  chatbot: "Chat widget",
  "custom-itinerary": "Custom itinerary request",
  newsletter: "Newsletter sign-up",
  "welcome-popup": "Welcome popup enquiry",
};

const fieldLabels: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  destination: "Destination",
  travelDate: "Travel date",
  travellers: "Travellers",
  budget: "Budget",
  message: "Message",
  days: "Days",
  dayPlans: "Day-by-day plan",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function label(key: string): string {
  return fieldLabels[key] ?? key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());
}

function renderValue(value: unknown): string {
  if (Array.isArray(value)) {
    return `<ol style="margin:4px 0 0;padding-left:18px;">${value
      .map((item) => `<li style="margin-bottom:4px;">${renderValue(item)}</li>`)
      .join("")}</ol>`;
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>)
      .map(([k, v]) => `<strong>${escapeHtml(label(k))}:</strong> ${renderValue(v)}`)
      .join("<br/>");
  }
  return escapeHtml(String(value ?? "—")).replace(/\n/g, "<br/>");
}

function renderText(value: unknown, indent = ""): string {
  if (Array.isArray(value)) return value.map((v, i) => `\n${indent}  ${i + 1}. ${renderText(v, indent + "   ")}`).join("");
  if (value && typeof value === "object")
    return Object.entries(value as Record<string, unknown>)
      .map(([k, v]) => `${label(k)}: ${renderText(v, indent)}`)
      .join(`; `);
  return String(value ?? "—");
}

function renderLeadHtml(source: string, payload: Record<string, unknown>) {
  const rows = Object.entries(payload)
    .map(
      ([key, value]) => `
        <tr>
          <td style="padding:8px 12px;font-weight:600;vertical-align:top;white-space:nowrap;border-bottom:1px solid #e5e7eb;">${escapeHtml(label(key))}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;">${renderValue(value)}</td>
        </tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#16241d;">
      <h2 style="margin:0 0 4px;">New ${escapeHtml(sourceLabels[source] ?? source)}</h2>
      <p style="margin:0 0 16px;color:#6b7280;">Received ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST via planourtravel.com</p>
      <table style="border-collapse:collapse;width:100%;max-width:640px;">${rows}</table>
    </div>`;
}

/**
 * Sends a form submission to the team inboxes. Throws if SMTP is configured
 * but the send fails, so the API route can tell the visitor to retry rather
 * than silently losing the enquiry.
 */
export async function sendLeadEmail(source: string, payload: Record<string, unknown>): Promise<boolean> {
  const mailer = getTransporter();
  if (!mailer) {
    console.error("sendLeadEmail: SMTP_HOST / SMTP_USER / SMTP_PASS are not set — enquiry not emailed.");
    return false;
  }

  const name = typeof payload.name === "string" ? payload.name : typeof payload.email === "string" ? payload.email : "Website visitor";
  const replyTo = typeof payload.email === "string" ? payload.email : undefined;
  const from = process.env.SMTP_FROM || `Plan Our Travel Website <${process.env.SMTP_USER}>`;
  const kind = sourceLabels[source] ?? source;

  await mailer.sendMail({
    from,
    to: TO,
    replyTo,
    subject: `${kind}: ${name}`.replace(/[\r\n\t]+/g, " ").slice(0, 150),
    html: renderLeadHtml(source, payload),
    text: `${kind}\n\n${Object.entries(payload)
      .map(([k, v]) => `${label(k)}: ${renderText(v)}`)
      .join("\n")}`,
  });
  return true;
}
