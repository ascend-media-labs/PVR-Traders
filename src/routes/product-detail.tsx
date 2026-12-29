import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ProductDetailSection } from "@/components/pvr/product-detail-section";
import { ArrowLeft } from "lucide-react";
import { materials } from "@/lib/pvr-content";
import { Navbar, Footer, FloatingContactActions } from "@/components/pvr/navigation";
import { buildPageHead, getBreadcrumbSchema, getProductSchema } from "@/lib/seo";

type ProductSearch = {
  product?: string | undefined;
};

function parseProductIndex(raw: unknown): number | null {
  if (raw === undefined || raw === null || raw === "") return 0;
  const str = String(raw).trim();
  if (!/^\d+$/.test(str)) return null;
  const num = Number.parseInt(str, 10);
  if (num < 0 || num >= materials.length) return null;
  return num;
}

export const Route = createFileRoute("/product-detail")({
  validateSearch: (search: Record<string, unknown>): ProductSearch => ({
    product: search["product"] !== undefined ? String(search["product"]) : undefined,
  }),
  loaderDeps: ({ search }) => ({ product: search.product }),
  loader: ({ deps }) => {
    const index = parseProductIndex(deps.product);
    if (index === null) {
      throw notFound();
    }
    return { index };
  },
  head: ({ loaderData }) => {
    const index = loaderData?.index ?? 0;
    const product = materials[index] ?? materials[0]!;
    const path = `/product-detail?product=${index}`;
    return buildPageHead({
      title: `${product.title} | Specifications & Procurement | PVR Traders`,
      description: `${product.description} ${product.tag} (${product.spec}). Direct bulk procurement from PVR Traders.`,
      path,
      ogImage: product.image,
      structuredData: [
        getProductSchema(product, index),
        getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products & Materials", path: "/services" },
          { name: product.title, path },
        ]),
      ],
    });
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { index: loaderIndex } = Route.useLoaderData();
  const navigate = useNavigate({ from: Route.fullPath });
  const [selectedIndex, setSelectedIndex] = useState<number>(loaderIndex);

  useEffect(() => {
    setSelectedIndex(loaderIndex);
  }, [loaderIndex]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.has("product")) {
      const stored = sessionStorage.getItem("pvr_selected_product");
      if (stored !== null && /^\d+$/.test(stored)) {
        const idx = Math.max(0, Math.min(materials.length - 1, parseInt(stored, 10)));
        setSelectedIndex(idx);
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleSelectProduct = (index: number) => {
    setSelectedIndex(index);
    sessionStorage.setItem("pvr_selected_product", String(index));
    navigate({ search: { product: String(index) }, replace: true });
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4"
      >
        Skip to content
      </a>
      <Navbar />

      <main id="main-content" className="product-detail-page-main">
        {/* Sleek Sub Navigation / Back Link */}
        <div className="product-detail-subnav">
          <div className="container-width product-detail-subnav-inner">
            <Link to="/services" className="product-detail-back-pill">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Products</span>
            </Link>
          </div>
        </div>

        {/* Main Configurator Workspace */}
        <div className="container-width product-detail-workspace-inner">
          <ProductDetailSection
            selectedIndex={selectedIndex}
            onSelectProduct={handleSelectProduct}
          />
        </div>
      </main>

      <Footer />
      <FloatingContactActions />
    </>
  );
}
