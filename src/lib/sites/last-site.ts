import { scopedCookieName } from "@/lib/config/base-path";

// Which site the user was last looking at. The cross-site surfaces (/app/me —
// Meine Aufgaben and its tabs) have no site segment in their URL, but the
// sidebar still needs a site to anchor its navigation and its Standort
// switcher on. Without this they fell back to "the first accessible site",
// which made the switcher appear to forget the user's choice the moment they
// opened Meine Aufgaben.
//
// Same mechanism as the saved-language cookie (LOCALE_COOKIE): written from the
// client, read server-side, scoped by base path so / and /sandbox never share
// it (SLD_SANDBOX_READINESS_RULES.md rule 3). It is a convenience only — the
// value is never trusted for access: /app/me re-checks it against the sites the
// user may actually reach and ignores anything else.
export const LAST_SITE_COOKIE = scopedCookieName("sld-last-site");

export const LAST_SITE_MAX_AGE_SECONDS = 60 * 60 * 24 * 90;
