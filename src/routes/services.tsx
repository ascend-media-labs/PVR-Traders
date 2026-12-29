import { createFileRoute } from "@tanstack/react-router";
import { Navbar, Footer, FloatingContactActions } from "@/components/pvr/navigation";
import { Services } from "@/components/pvr/sections";
import { buildPageHead, getBreadcrumbSchema, getServicesItemListSchema } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () =>
    buildPageHead({
      title: "Products & Materials | PVR Traders",
      description:
        "Complete range of certified building materials backed by dependable batch quality and punctual logistics.",
      path: "/services",
      ogImage: "/images/cement-supply.jpg",
      structuredData: [
        getServicesItemListSchema(),
        getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products & Materials", path: "/services" },
        ]),
      ],
    }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="services-page-main">
        <Services isStandalonePage={true} />
      </main>
      <Footer />
      <FloatingContactActions />
    </>
  );
}
