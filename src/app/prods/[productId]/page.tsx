type ProductType = {
  params: Promise<{
    productId: string;
  }>;
};

export default async function ProductDetailPage({ params }: ProductType) {
  const { productId } = await params;
  return (
    <main className="p-6 space-y-2">
      <h1>Product Details: {productId}</h1>
      <p>Viewing specifications for product #{productId}.</p>
    </main>
  );
}


