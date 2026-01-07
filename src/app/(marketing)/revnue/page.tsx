import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Revenue | Zero Dependency",
  description: "Track revenue performance and growth metrics.",
};

export default function Revenue() {
  return (
    <main className="p-6 space-y-2">
      <h1>Revenue Page</h1>
      <p>Track revenue performance and growth metrics.</p>
    </main>
  );
}

