import imageUrlBuilder from "@sanity/image-url";
import type { Image } from "sanity";
import { configured, dataset, projectId } from "../env";

const builder = configured
  ? imageUrlBuilder({ projectId, dataset })
  : null;

/** Build an optimized Sanity image URL. Returns null when unconfigured. */
export function urlFor(source: Image) {
  return builder ? builder.image(source) : null;
}
