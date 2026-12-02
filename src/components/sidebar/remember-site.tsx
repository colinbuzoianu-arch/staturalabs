"use client";

import { useEffect } from "react";
import {
  LAST_SITE_COOKIE,
  LAST_SITE_MAX_AGE_SECONDS,
} from "@/lib/sites/last-site";

// Records the site the user is currently in, so the cross-site surfaces
// (/app/me) can keep showing it in the Standort switcher instead of silently
// falling back to the first accessible site. Renders nothing.
//
// Written from the client because a Server Component render may not set a
// cookie — the same reason the locale cookie is set in locale-context.tsx.
export function RememberSite({ siteId }: { siteId: string }) {
  useEffect(() => {
    // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API isn't supported in Safari; a plain cookie write is the broadly-compatible choice for a simple non-httpOnly preference cookie like this one (same call as locale-context.tsx).
    document.cookie = `${LAST_SITE_COOKIE}=${encodeURIComponent(siteId)}; path=/; max-age=${LAST_SITE_MAX_AGE_SECONDS}; SameSite=Lax`;
  }, [siteId]);

  return null;
}
