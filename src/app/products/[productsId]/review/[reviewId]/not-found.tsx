"use client";

import { usePathname } from "next/navigation";

export default function NotFound() {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const productId = segments[2] ?? "unknown";
  const reviewId = segments[4] ?? "unknown";

  return (
    <main className="p-6 space-y-2">
      <h2>
        Review {reviewId} not found for product {productId}
      </h2>
      <p>Please verify the product and review identifiers.</p>
    </main>
  );
}
