export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      {children}
      <section>
        <h2>Featured Products</h2>
      </section>
    </div>
  );
}
