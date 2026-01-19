import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Documentation | Zero Dependency",
  description: "Explore feature and concept documentation.",
};

type NestedRoutingPageProps = {
  params: Promise<{
    slug?: string[];
  }>;
};

export default async function NestedRoutingPage({
  params,
}: NestedRoutingPageProps) {
  const { slug } = await params;

  if (slug?.length === 2) {
    return (
      <main className="p-6">
        <h1>
          Viewing docs for feature {slug[0]} and concept {slug[1]}
        </h1>
      </main>
    );
  }

  if (slug?.length === 1) {
    return (
      <main className="p-6">
        <h1>Viewing docs for feature {slug[0]}</h1>
      </main>
    );
  }

  return (
    <main className="p-6">
      <h1>Docs Home Page</h1>
    </main>
  );
}
