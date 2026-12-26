import { Suspense } from "react";

async function Slug({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return <p className="text-2xl text-coffee-950">{slug}</p>;
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="px-6 py-20 text-center">
      <Suspense fallback={<p className="text-coffee-700">Loading...</p>}>
        <Slug params={params} />
      </Suspense>
    </div>
  );
}
