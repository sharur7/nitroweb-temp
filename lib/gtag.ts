export const GOOGLE_ADS_ID =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18510212786";

export const GOOGLE_ADS_CONVERSION_LABEL =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || "hbK5CIvkjpsDELLdrfpE";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export interface GoogleAdsConversionParams {
  sendTo?: string;
  value?: number;
  currency?: string;
}

/**
 * Triggers a Google Ads conversion event.
 * Uses default conversion parameters matching the Google Ads conversion snippet:
 * send_to: 'AW-18510212786/hbK5CIvkjpsDELLdrfpE', value: 1.0, currency: 'INR'
 */
export function trackGoogleAdsConversion(params?: GoogleAdsConversionParams) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  const send_to =
    params?.sendTo ||
    (GOOGLE_ADS_ID && GOOGLE_ADS_CONVERSION_LABEL
      ? `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`
      : undefined);

  if (!send_to) return;

  window.gtag("event", "conversion", {
    send_to,
    value: params?.value ?? 1.0,
    currency: params?.currency ?? "INR",
  });
}
