import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";
import { products } from "@/data/site";
import { SITE_URL } from "@/lib/seo";

// Update only for significant changes to the shared catalog or product templates.
const catalogUpdated = "2026-12-23";
// Record later individual content changes here without redating unrelated products.
const productUpdates: Record<string, string> = {};
const homeLinksUpdated = "2026-12-29";
const latestPost = blogPosts.reduce((latest, post) => post.dateISO > latest ? post.dateISO : latest, "2026-10-26");

const staticRoutes = [
  { route: "", lastModified: homeLinksUpdated > latestPost ? homeLinksUpdated : latestPost },
  { route: "/products", lastModified: catalogUpdated },
  { route: "/products/high-speed-doors", lastModified: catalogUpdated },
  { route: "/products/industrial-sectional-doors", lastModified: catalogUpdated },
  { route: "/products/loading-dock-equipment", lastModified: catalogUpdated },
  ...products.map(({ slug }) => ({
    route: `/products/${slug}`,
    lastModified: productUpdates[slug] > catalogUpdated ? productUpdates[slug] : catalogUpdated,
  })),
  { route: "/solutions", lastModified: "2026-10-26" },
  { route: "/solutions/food-beverage", lastModified: "2026-10-19" },
  { route: "/solutions/pharmaceutical-cleanroom", lastModified: "2026-10-19" },
  { route: "/solutions/cold-chain", lastModified: "2026-10-19" },
  { route: "/solutions/automotive-automated-manufacturing", lastModified: "2026-10-19" },
  { route: "/solutions/logistics-warehousing", lastModified: "2026-10-19" },
  { route: "/project-support/rapid-doors-for-an-automated-assembly-workshop", lastModified: "2026-10-19" },
  { route: "/project-support", lastModified: "2026-10-19" },
  { route: "/project-support/cleanroom-zipper-door-access", lastModified: "2026-10-19" },
  { route: "/project-support/integrated-logistics-loading-bay", lastModified: "2026-10-19" },
  { route: "/project-support/exterior-high-speed-spiral-door", lastModified: "2026-10-19" },
  { route: "/quality-certifications", lastModified: "2026-10-19" },
  { route: "/source/blog", lastModified: latestPost },
  { route: "/about", lastModified: "2026-10-09" },
  { route: "/contact", lastModified: "2026-11-09" },
  { route: "/privacy", lastModified: "2026-10-09" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map(({ route, lastModified }) => ({ url: SITE_URL + route, lastModified })),
    ...Array.from({ length: Math.ceil(products.length / 4) - 1 }, (_, i) => ({
      url: `${SITE_URL}/products?page=${i + 2}`,
      lastModified: catalogUpdated,
    })),
    ...Array.from({ length: Math.ceil(blogPosts.length / 6) - 1 }, (_, i) => ({
      url: `${SITE_URL}/source/blog?page=${i + 2}`,
      lastModified: latestPost,
    })),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/source/blog/${post.slug}`,
      lastModified: post.updatedISO ?? post.dateISO,
    })),
  ];
}
