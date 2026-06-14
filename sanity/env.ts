/** Sanity environment. `configured` lets the app degrade gracefully when no
 *  project is wired (blog/customers show an empty state instead of crashing). */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2024-10-01";

export const configured = projectId.length > 0;
