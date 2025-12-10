import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";

export const client = createClient({
  projectId: "is8dj5uv",
  dataset: "production",
  apiVersion: "2024-06-01",
  useCdn: false,
})

const builder = createImageUrlBuilder(client);

export function urlFor(source: any) {
  return builder.image(source);
}