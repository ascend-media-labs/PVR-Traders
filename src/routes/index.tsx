import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar, Footer, FloatingContactActions } from "@/components/pvr/navigation";
import { buildPageHead, getOrganizationSchema, getWebSiteSchema } from "@/lib/seo";
import {
  Hero,
  MaterialsCarousel,
  About,
  Services,
  Clients,
  ProjectCategories,
  WhyChooseUs,
  Contact,
} from "@/components/pvr/sections";
export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: "PVR Traders | Premium Construction Materials",
      description:
        "Build with confidence. PVR Traders supplies quality cement, iron and steel, sand, crusher chips, and cement bricks for residential, commercial and infrastructure projects.",
      path: "/",
      ogTitle: "PVR Traders | Premium Construction Materials",
      ogDescription:
        "Building strong foundations for a better tomorrow. Discover quality materials and dependable construction supply from PVR Traders.",
      ogImage: "/images/hero/hero-1.jpg",
      structuredData: [getOrganizationSchema(), getWebSiteSchema()],
    }),
  component: Index,
});
function Index() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <MaterialsCarousel />
        <About />
        <Services isStandalonePage={false} />
        <Clients />
        <ProjectCategories />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
      <FloatingContactActions />
    </>
  );
}
