import { z } from "zod";

export const quickInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  email: z.email("Enter a valid email address").max(254),
  phone: z.string().trim().min(8, "Enter a valid phone number").max(25, "Enter a valid phone number").regex(/^[0-9+()\-.\s]+$/, "Enter a valid phone number"),
  travelDate: z.string().max(30).optional(),
  days: z.string().max(10).optional(),
  persons: z.string().max(10).optional(),
  comments: z.string().max(1000).optional(),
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
