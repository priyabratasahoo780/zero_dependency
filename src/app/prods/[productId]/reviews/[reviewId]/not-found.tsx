"use client";

import { usePathname } from "next/navigation";

export default function NotFoundProduct() {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const productId = segments[2] ?? "unknown";
  const reviewId = segments[4] ?? "unknown";

  return (
    <main className="p-6 space-y-2">
      <h1>
        Review {reviewId} not found for product {productId}
      </h1>
      <p>Please check the product or review ID and try again.</p>
    </main>
  );
}

