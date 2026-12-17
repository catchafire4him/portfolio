export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  business: string;
  city: string;
  verified: boolean;
};

/**
 * Keep empty until real clients explicitly approve publication.
 * UI sections render only when `verifiedTestimonials.length > 0`.
 */
export const testimonials: readonly Testimonial[] = [];

export const verifiedTestimonials = testimonials.filter((item) => item.verified);
