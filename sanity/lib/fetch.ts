import { client } from "./client";

/**
 * Thin fetch wrapper. Returns `fallback` when Sanity isn't configured (so the
 * site builds + runs without a project) and uses Next's ISR cache otherwise.
 */
export async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
  fallback: T,
  revalidate = 60,
): Promise<T> {
  if (!client) return fallback;
  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate },
    });
  } catch {
    return fallback;
  }
}
