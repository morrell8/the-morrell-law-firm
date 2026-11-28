import type { MetadataRoute } from "next";
import { BASE_URL } from "./utils/constants";

// The site's public pages. Add a line here when you add a page.
const routes = [
  { path: "", priority: 1 },
  { path: "our-results", priority: 0.8 },
  { path: "motor-vehicle-wreck", priority: 0.8 },
  { path: "contact-us", priority: 0.8 },
  { path: "privacy-policy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BASE_URL.replace(/\/$/, "");
  const lastModified = new Date();
  return routes.map(({ path, priority }) => ({
    url: path ? `${base}/${path}` : `${base}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  }));
}
