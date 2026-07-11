import type { MetadataRoute } from "next";
import { SITE } from "./components/ui";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/child-adolescent", "/adults", "/athletes", "/about", "/consulting", "/contact"];
  return routes.map((path) => ({
    url: `${SITE}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
}
