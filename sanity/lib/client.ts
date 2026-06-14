import { createClient } from "next-sanity";
import { apiVersion, configured, dataset, projectId } from "../env";

/** Read client. Null when no project is configured. */
export const client = configured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: "published",
    })
  : null;
