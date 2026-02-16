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
      <div>
        <h1>
          Viewing docs for feature {slug[0]} and concept {slug[1]}
        </h1>
      </div>
    );
  }

  if (slug?.length === 1) {
    return (
      <div>
        <h1>Viewing docs for feature {slug[0]}</h1>
      </div>
    );
  }

  return (
    <div>
      <h1>Docs Home Page</h1>
    </div>
  );
}
