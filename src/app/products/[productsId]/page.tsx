type ProductsProps = {
  params: Promise<{
    productsId: string;
  }>;
};

export default async function ProductsPage({ params }: ProductsProps) {
  const { productsId } = await params;
  return (
    <main className="p-6 space-y-2">
      <h1>Product Detail: {productsId}</h1>
      <p>Viewing details and reviews for product #{productsId}.</p>
    </main>
  );
}
