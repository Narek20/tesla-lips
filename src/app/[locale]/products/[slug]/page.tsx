import { products } from "@/src/data/product";
import { Product } from "@/src/types/product";
import { notFound } from "next/navigation";
import Image from "next/image";
import ProductClient from "@/src/components/product/ProductPageClient";

interface ProductPageProps {
  params: { slug: string };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product: Product | undefined = products.find(
    (item) => item.slug === slug
  );

  if (!product) return notFound();

  return (
    <main className="min-h-screen bg-black text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        <div className="relative aspect-square w-full rounded-3xl overflow-hidden border border-zinc-800">
          <Image
            src={product.img}
            alt={product.name}
            className="object-cover"
          />
        </div>

        <ProductClient product={product} />
      </div>
    </main>
  );
}
