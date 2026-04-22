import { ProductListingClient } from "@/components/product/ProductListingClient";

export const metadata = {
  title: "Shop All Products | Notti Pet Food",
  description: "Browse our range of premium slow-baked pet food, freeze-dried treats, and supplements.",
};

export default function ProductsPage() {
  return <ProductListingClient />;
}
