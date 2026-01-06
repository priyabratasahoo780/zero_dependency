import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customers | Zero Dependency",
  description: "Manage customer insights and engagement.",
};

export default function Customer() {
  return (
    <main className="p-6 space-y-2">
      <h1>Customer Page</h1>
      <p>Manage customer insights and engagement.</p>
    </main>
  );
}

