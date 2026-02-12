type ProductType = {
  params: Promise<{
    productId: string;
  }>;
};

export default async function ProductDetailPage({ params }: ProductType) {
  const { productId } = await params;
  return (
    <main>
      <h1>Product Details: {productId}</h1>
      <p>Viewing specifications for product #{productId}.</p>
    </main>
  );
}


