import type { MetadataRoute } from "next";

const SITE_URL = "https://www.dodaily.co.in";

const ROUTES = [
  "",
  "/coaching",
  "/coaching/class-x",
  "/coaching/class-xi",
  "/my-classes",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
  }));
}