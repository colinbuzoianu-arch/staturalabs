import "server-only";

import { cookies } from "next/headers";
import { LAST_SITE_COOKIE } from "./last-site";

// The remembered site id, or null. Callers MUST check the value against the
// sites the signed-in user may actually access before using it — a cookie is
// user-controlled input, so this is a preference, never an authorisation.
export async function getLastSiteId(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(LAST_SITE_COOKIE)?.value ?? null;
}

// The site to anchor a non-site-scoped shell surface on: the remembered site
// when it is still accessible, otherwise the first accessible one.
export async function resolveAnchorSite<T extends { id: string }>(
  sites: readonly T[],
): Promise<T | undefined> {
  if (sites.length === 0) return undefined;
  const remembered = await getLastSiteId();
  return sites.find((s) => s.id === remembered) ?? sites[0];
}
