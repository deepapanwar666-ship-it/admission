
"use client";

import { useEffect } from "react";
import { ANALYTICS } from "@/lib/site";
import { buildUserData, loadAndSetFromThankYou } from "@/lib/enhanced-conversions";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    oaiq?: (...args: unknown[]) => void;
  }
}

export function ThankYouTracking({ college }: { college: string }) {
  useEffect(() => {
    const ecData = loadAndSetFromThankYou();

    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({ event: "thank_you", college });
    window.dataLayer.push({ event: "FormFilled", college });

    // OpenAI Ads Conversion Tracking - UPES
    if (college.toLowerCase().includes("upes")) {
      if (typeof window.oaiq === "function") {
        window.oaiq("measure", "lead_created", {
          type: "customer_action",
        });

        console.log("[OpenAI Ads] UPES lead_created event sent");
      } else {
        console.error("[OpenAI Ads] Pixel function unavailable on Thank You page");
      }
    }

    // Existing Google Ads tracking - unchanged
    if (typeof window.gtag === "function") {
      const adsId = ANALYTICS.googleAdsId;
      const label = ANALYTICS.googleAdsConversionLabel;

      if (adsId && label) {
        window.gtag("event", "conversion", {
          send_to: `${adsId}/${label}`,
          value: 1.0,
          currency: "INR",
          event_category: "Lead",
          event_label: "Thank You Page",
          ...(ecData ? { user_data: buildUserData(ecData) } : {}),
        });
      }
    }
  }, [college]);

  return null;
}
