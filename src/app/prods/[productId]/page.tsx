type ProductType = {
  params: Promise<{
    productId: string;
  }>;
};

export default async function ProductDetailPage({ params }: ProductType) {
  const { productId } = await params;
  return (
    <div>
      <h1>Product Details: {productId}</h1>
    </div>
  );
}


