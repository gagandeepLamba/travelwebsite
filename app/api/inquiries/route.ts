import { NextResponse } from "next/server";
import { z } from "zod";
import {
  chatbotInquirySchema,
  customItinerarySchema,
  quickInquirySchema,
  tripPlannerSchema,
  welcomePopupSchema,
} from "@/lib/validations/inquiry";
import { saveLead } from "@/lib/server/leads";
import { deliver } from "@/lib/server/deliver";
import { guardFormRequest } from "@/lib/server/request-guard";

const inquirySchema = z.union([
  quickInquirySchema.safeExtend({ source: z.literal("quick-inquiry") }),
  tripPlannerSchema.extend({ source: z.literal("trip-planner") }),
  chatbotInquirySchema.extend({ source: z.literal("chatbot") }),
  customItinerarySchema.extend({ source: z.literal("custom-itinerary") }),
  welcomePopupSchema.extend({ source: z.literal("welcome-popup") }),
]);

export async function POST(request: Request) {
  const guard = await guardFormRequest(request, "inquiries");
  if (!guard.ok) return guard.response;
  const body = guard.body;

  const result = inquirySchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: result.error.issues.map((i) => ({ path: i.path, message: i.message })) },
      { status: 422 }
    );
  }

  if (
    result.data.source === "custom-itinerary" &&
    result.data.dayPlans.length !== result.data.days
  ) {
    return NextResponse.json(
      { error: "Validation failed", issues: [{ message: "Day plans must match the number of days" }] },
      { status: 422 }
    );
  }

  const { source, ...payload } = result.data;
  await saveLead(source, payload);
  return deliver(source, payload);
}
