import { z } from "zod";

export const quickInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  email: z.email("Enter a valid email address").max(254),
  phone: z.string().trim().min(8, "Enter a valid phone number").max(25, "Enter a valid phone number").regex(/^[0-9+()\-.\s]+$/, "Enter a valid phone number"),
  service: z.enum(["flight", "hotel", "package"]).optional(),
  tour: z.string().trim().max(200).optional(),
  origin: z.string().trim().max(100).optional(),
  destination: z.string().trim().max(100).optional(),
  travelDate: z.iso.date().or(z.literal("")).optional(),
  endDate: z.iso.date().or(z.literal("")).optional(),
  rooms: z.string().regex(/^[1-9]\d{0,2}$/, "Enter a valid room count").optional(),
  days: z.string().max(10).optional(),
  persons: z.string().regex(/^[1-9]\d{0,2}$/, "Enter a valid traveller count").or(z.literal("")).optional(),
  comments: z.string().max(1000).optional(),
}).superRefine((data, ctx) => {
  const error = (field: string, message: string) =>
    ctx.addIssue({ code: "custom", path: [field], message });
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date());
  if (data.travelDate && data.travelDate < today) error("travelDate", "Choose today or a future date");
  if (!data.service) return;
  if (!data.persons) error("persons", "Enter the number of travellers");
  if (data.service === "package") {
    if (!data.tour) error("tour", "Choose a package");
    return;
  }
  const hotel = data.service === "hotel";
  if (!data.destination) error("destination", "Enter a destination");
  if (!hotel && !data.origin) error("origin", "Enter your departure city");
  if (!hotel && data.origin && data.origin.toLowerCase() === data.destination?.toLowerCase())
    error("destination", "Choose a different arrival city");
  if (!data.travelDate) error("travelDate", "Choose a date");
  if (hotel && !data.rooms) error("rooms", "Enter the number of rooms");
  if (hotel && !data.endDate) error("endDate", "Choose a check-out date");
  if (data.endDate && data.travelDate && (hotel ? data.endDate <= data.travelDate : data.endDate < data.travelDate))
    error("endDate", hotel ? "Check out after check-in" : "Return on or after departure");
});

export type QuickInquiryInput = z.infer<typeof quickInquirySchema>;

export const welcomePopupSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  phone: z.string().trim().min(8, "Enter a valid phone number").max(25, "Enter a valid phone number").regex(/^[0-9+()\-.\s]+$/, "Enter a valid phone number"),
  email: z.email("Enter a valid email address").max(254),
  destination: z.string().max(200).optional(),
});

export type WelcomePopupInput = z.infer<typeof welcomePopupSchema>;

export const tripPlannerSchema = z.object({
  tripType: z.enum([
    "india-tours",
    "international-tours",
    "yoga-retreats",
    "luxury-trains",
    "honeymoon",
    "spiritual-tours",
    "custom",
  ]),
  interest: z.string().min(1, "Please tell us what you're interested in").max(200),
  travelDate: z.string().min(1, "Please choose an approximate travel date").max(30),
  travelers: z.string().min(1, "Please select the number of travellers").max(30),
  budget: z.string().min(1, "Please select a budget range").max(50),
  name: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  email: z.email("Enter a valid email address").max(254),
  phone: z.string().trim().min(8, "Enter a valid phone number").max(25, "Enter a valid phone number").regex(/^[0-9+()\-.\s]+$/, "Enter a valid phone number"),
});

export type TripPlannerInput = z.infer<typeof tripPlannerSchema>;

export const chatbotInquirySchema = z.object({
  tripType: z.enum([
    "india-tours",
    "international-tours",
    "yoga-retreats",
    "luxury-trains",
    "honeymoon",
    "spiritual-tours",
    "custom",
  ]),
  name: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  email: z.email("Enter a valid email address").max(254),
  phone: z.string().trim().min(8, "Enter a valid phone number").max(25, "Enter a valid phone number").regex(/^[0-9+()\-.\s]+$/, "Enter a valid phone number"),
  message: z.string().max(1000).optional(),
});

export type ChatbotInquiryInput = z.infer<typeof chatbotInquirySchema>;

export const newsletterSchema = z.object({
  email: z.email("Enter a valid email address").max(254),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const customItinerarySchema = z.object({
  country: z.string().min(1, "Please select a destination").max(100),
  days: z.number().int().min(1, "At least 1 day").max(60, "For 60+ day trips, please call us directly"),
  dayPlans: z
    .array(
      z.object({
        day: z.number().int().min(1).max(60),
        plan: z.string().max(500).optional(),
      })
    )
    .min(1, "Please tell us about at least one day")
    .max(60),
  name: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  email: z.email("Enter a valid email address").max(254),
  phone: z.string().trim().min(8, "Enter a valid phone number").max(25, "Enter a valid phone number").regex(/^[0-9+()\-.\s]+$/, "Enter a valid phone number"),
  notes: z.string().max(1000).optional(),
});

export type CustomItineraryInput = z.infer<typeof customItinerarySchema>;
