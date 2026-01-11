import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Zero Dependency",
  description: "Select a product to view its details and reviews.",
};

export default function Products() {
  return (
    <main className="p-6 space-y-2">
      <h1>Details of Products</h1>
      <p>Select a product to view its details and reviews.</p>
    </main>
  );
}
