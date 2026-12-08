import type { Testimonial } from "@/lib/types";

/**
 * Genuine traveller reviews only — real names, real trips, shared with the
 * traveller's consent. Placeholder reviews were removed: fake testimonials
 * breach Google's review policies and India's consumer rules on online
 * reviews (BIS IS 19000:2022).
 *
 * While this list is empty, the homepage section, the /testimonials page
 * and every link to it are hidden automatically.
 */
export const testimonials: Testimonial[] = [];

export const hasTestimonials = testimonials.length > 0;
