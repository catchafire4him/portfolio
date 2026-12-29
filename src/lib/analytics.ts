"use client";

import posthog from "posthog-js";

type EventProps = Record<string, string | number | boolean | undefined>;

/**
 * Sends a privacy-safe PostHog custom event when analytics is configured.
 * Guards against blocked or unavailable PostHog so UI actions never fail.
 */
export function captureEvent(event: string, properties?: EventProps): void {
  try {
    if (typeof window === "undefined") return;
    if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
    if (typeof posthog?.capture !== "function") return;
    posthog.capture(event, properties);
  } catch {
    // Analytics failures must never interrupt navigation or form submission.
  }
}
