import { createFileRoute } from "@tanstack/react-router";
import { Navbar, Footer, FloatingContactActions } from "@/components/pvr/navigation";
import { About, WhyChooseUs } from "@/components/pvr/sections";
import { buildPageHead, getBreadcrumbSchema, getOrganizationSchema } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "About Us | PVR Traders - Construction Materials",
      description:
        "Discover PVR Traders' dedication to quality building materials, proven batch testing, and dependable logistics.",
      path: "/about",
      ogImage: "/images/hero/hero-5.jpg",
      structuredData: [
        getOrganizationSchema(),
        getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]),
      ],
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" style={{ minHeight: "70vh", paddingBottom: "30px" }}>
        <About headingAs="h1" />
        <WhyChooseUs />
      </main>
      <Footer />
      <FloatingContactActions />
    </>
  );
}
