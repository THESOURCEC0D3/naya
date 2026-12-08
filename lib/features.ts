/**
 * Feature flags. Everything defaults to OFF; turn a flag on by setting its
 * env variable to "true" (e.g. in .env.local or the Vercel dashboard) and
 * rebuilding — NEXT_PUBLIC_ values are inlined at build time.
 */
export const FEATURES = {
  /** "Product Assistant — coming soon" CTA on the home and product pages. */
  productAssistant: process.env.NEXT_PUBLIC_FEATURE_PRODUCT_ASSISTANT === "true",
} as const;
