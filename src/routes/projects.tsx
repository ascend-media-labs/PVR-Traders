import { createFileRoute } from "@tanstack/react-router";
import { Navbar, Footer, FloatingContactActions } from "@/components/pvr/navigation";
import { ProjectCategories } from "@/components/pvr/sections";
import { buildPageHead, getBreadcrumbSchema } from "@/lib/seo";

export const Route = createFileRoute("/projects")({
  head: () =>
    buildPageHead({
      title: "Project Categories | PVR Traders",
      description:
        "Supplying dependable structural materials for residential, commercial, and large-scale infrastructure projects.",
      path: "/projects",
      ogImage: "/images/iron-steel-supply.jpg",
      structuredData: getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Project Categories", path: "/projects" },
      ]),
    }),
  component: ProjectsPage,
});

function ProjectsPage() {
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
        <ProjectCategories headingAs="h1" />
      </main>
      <Footer />
      <FloatingContactActions />
    </>
  );
}
