import { notFound } from "next/navigation";

type ProductsProps = {
  params: Promise<{
    reviewId: string;
    productsId: string;
  }>;
};

export default async function ReviewDetailPage({ params }: ProductsProps) {
  const { reviewId, productsId } = await params;
  if (parseInt(reviewId, 10) > 1000) {
    notFound();
  }

  return (
    <main className="p-6">
      <h1>
        Review {reviewId} for {productsId}
      </h1>
    </main>
  );
}

