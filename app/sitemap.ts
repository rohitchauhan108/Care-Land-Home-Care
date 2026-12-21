import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog";
import { programs, services, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/services", "/programs", "/get-paid-to-care", "/areas-we-serve", "/faq", "/contact", "/careers", "/request-care",
    ...services.map((s) => `/services/${s.slug}`),
    ...programs.map((p) => `/programs/${p.slug}`),
    "/blog",
    ...posts.map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), priority: p === "" ? 1 : 0.8 }));
}
