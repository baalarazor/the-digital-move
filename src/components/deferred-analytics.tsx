"use client";

import { useEffect } from "react";

type DeferredAnalyticsProps = {
  measurementId: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function DeferredAnalytics({ measurementId }: DeferredAnalyticsProps) {
  useEffect(() => {
    const hasConsent = window.localStorage.getItem("tdm-cookie-consent") === "accepted";
    if (!hasConsent) {
      return;
    }

    if (document.querySelector(`script[data-tdm-ga=\"${measurementId}\"]`)) {
      return;
    }

    const loadAnalytics = () => {
      const script = document.createElement("script");
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      script.async = true;
      script.setAttribute("data-tdm-ga", measurementId);
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };

      window.gtag("js", new Date());
      window.gtag("config", measurementId);
    };

    if ("requestIdleCallback" in window) {
      const callbackId = window.requestIdleCallback(() => {
        loadAnalytics();
      }, { timeout: 3000 });

      return () => window.cancelIdleCallback(callbackId);
    }

    const timeoutId = globalThis.setTimeout(loadAnalytics, 3000);
    return () => globalThis.clearTimeout(timeoutId);
  }, [measurementId]);

  return null;
}
