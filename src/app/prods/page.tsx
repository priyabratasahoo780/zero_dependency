import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prods | Zero Dependency",
  description: "Browse the prods catalog.",
};

export default function Products() {
  const items = ["Product 1", "Product 2", "Product 3", "Product 4"];

  return (
    <main className="p-6 space-y-3">
      <h1>Products</h1>
      <ul className="list-disc pl-5 space-y-1">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  );
}
