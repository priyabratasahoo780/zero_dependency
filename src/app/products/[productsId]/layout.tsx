export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      {children}
      <section className="px-6 py-4">
        <h2>Featured Products</h2>
      </section>
    </div>
  );
}
