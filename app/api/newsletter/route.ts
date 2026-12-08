import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations/inquiry";
import { saveLead } from "@/lib/server/leads";
import { deliver } from "@/lib/server/deliver";
import { guardFormRequest } from "@/lib/server/request-guard";

export async function POST(request: Request) {
  const guard = await guardFormRequest(request, "newsletter");
  if (!guard.ok) return guard.response;
  const body = guard.body;

  const result = newsletterSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: result.error.issues.map((i) => ({ path: i.path, message: i.message })) },
      { status: 422 }
    );
  }

  await saveLead("newsletter", result.data);
  return deliver("newsletter", result.data);
}
