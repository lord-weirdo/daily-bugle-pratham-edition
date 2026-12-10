"use client";

import { Analytics } from "@vercel/analytics/next";
import posthog from "posthog-js";
import { useEffect } from "react";

let initialized = false;

export function trackEvent(
  eventName: string,
  properties?: Record<string, string | number | boolean>
) {
  if (!initialized) return;
  posthog.capture(eventName, properties);
}

export function SiteAnalytics() {
  useEffect(() => {
    if (initialized) return;

    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
    if (!key) return;

    posthog.init(key, {
      api_host: host,
      person_profiles: "always",
      capture_pageview: true,
      capture_pageleave: true,
      autocapture: true,
      enable_heatmaps: true,
      capture_performance: true,
      session_recording: {
        maskAllInputs: false,
      },
      loaded: (ph) => {
        const params = new URLSearchParams(window.location.search);
        const refTag = params.get("ref") || params.get("utm_source") || undefined;

        ph.register({
          viewport_width: window.innerWidth,
          viewport_height: window.innerHeight,
          screen_width: window.screen.width,
          screen_height: window.screen.height,
          device_pixel_ratio: window.devicePixelRatio,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          language: navigator.language,
          ...(refTag ? { custom_ref: refTag } : {}),
        });
      },
    });

    initialized = true;
  }, []);

  return <Analytics />;
}
