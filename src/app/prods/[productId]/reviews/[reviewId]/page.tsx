import { notFound } from "next/navigation";

type ReviewType = {
  params: Promise<{
    productId: string;
    reviewId: string;
  }>;
};

export default async function ReviewPage({ params }: ReviewType) {
  const { productId, reviewId } = await params;
  if (parseInt(reviewId, 10) > 1000) {
    notFound();
  }

  return (
    <div>
      <h1>
        Product {productId} — Review {reviewId}
      </h1>
    </div>
  );
}


