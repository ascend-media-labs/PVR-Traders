import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { materials } from "@/lib/pvr-content";
import {
  buildPageHead,
  getAbsoluteUrl,
  getBreadcrumbSchema,
  getOrganizationSchema,
  getProductSchema,
  getServicesItemListSchema,
  getWebSiteSchema,
} from "@/lib/seo";
import { buildSitemapXml } from "@/routes/sitemap[.]xml";

describe("SEO metadata and structured data", () => {
  it("builds unique head metadata with canonical, OG, Twitter, and JSON-LD", () => {
    const head = buildPageHead({
      title: "Test Page | PVR Traders",
      description: "Test description for SEO validation.",
      path: "/about",
      ogImage: "/images/hero/hero-5.jpg",
      structuredData: [
        getOrganizationSchema(),
        getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ],
    });

    expect(head.meta).toContainEqual({ title: "Test Page | PVR Traders" });
    expect(head.meta).toContainEqual({
      name: "description",
      content: "Test description for SEO validation.",
    });
    expect(head.meta).toContainEqual({ name: "robots", content: "index, follow" });
    expect(head.meta).toContainEqual({
      property: "og:url",
      content: getAbsoluteUrl("/about"),
    });
    expect(head.meta).toContainEqual({
      property: "og:image",
      content: getAbsoluteUrl("/images/hero/hero-5.jpg"),
    });
    expect(head.meta).toContainEqual({
      name: "twitter:image",
      content: getAbsoluteUrl("/images/hero/hero-5.jpg"),
    });
    expect(head.links).toContainEqual({
      rel: "canonical",
      href: getAbsoluteUrl("/about"),
    });
    expect(head.scripts).toHaveLength(2);
    expect(() => JSON.parse(head.scripts[0]!.children)).not.toThrow();
    expect(() => JSON.parse(head.scripts[1]!.children)).not.toThrow();
  });

  it("generates valid Organization, WebSite, ItemList, and Product JSON-LD schemas", () => {
    const org = getOrganizationSchema();
    expect(org["@type"]).toEqual(["Organization", "LocalBusiness"]);
    expect(org.sameAs).toContain("https://www.facebook.com/pvrcement");
    expect(org.sameAs).toContain("https://www.instagram.com/pvrcement/");

    const site = getWebSiteSchema();
    expect(site["@type"]).toBe("WebSite");

    const list = getServicesItemListSchema();
    expect(list["@type"]).toBe("ItemList");
    expect(list.itemListElement).toHaveLength(materials.length);

    const firstMaterial = materials[0]!;
    const product = getProductSchema(firstMaterial, 0);
    expect(product["@type"]).toBe("Product");
    expect(product.name).toBe(firstMaterial.title);
    expect(product.url).toBe(getAbsoluteUrl("/product-detail?product=0"));
  });

  it("generates valid sitemap.xml containing all static and dynamic product URLs", () => {
    const xml = buildSitemapXml("2026-12-29");
    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">");

    const expectedPaths = [
      "/",
      "/about",
      "/services",
      "/clients",
      "/projects",
      "/contact",
      ...materials.map((_, idx) => `/product-detail?product=${idx}`),
    ];

    for (const p of expectedPaths) {
      expect(xml).toContain(`<loc>${getAbsoluteUrl(p)}</loc>`);
    }
  });

  it("includes Sitemap directive in public/robots.txt", () => {
    const robotsPath = path.resolve(process.cwd(), "public", "robots.txt");
    const robots = fs.readFileSync(robotsPath, "utf-8");
    expect(robots).toContain("Allow: /");
    expect(robots).toContain("Sitemap: https://pvrtraders.com/sitemap.xml");
  });
});
