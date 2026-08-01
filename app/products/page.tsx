import type { Metadata } from "next";
import ProductsExplorer from "@/components/ProductsExplorer";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Laminate Flooring Products",
  description:
    "Browse Floor Trend's laminate collections: classic, premium, water resistant, herringbone, modern colors and wood effect — supplied and installed across North Macedonia.",
};

export default function ProductsPage() {
  return (
    <>
      <ProductsExplorer />
      <CTABanner />
    </>
  );
}
