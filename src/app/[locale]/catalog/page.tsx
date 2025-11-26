import CatalogClient from "@/src/components/catalog/CatalogClient";
import { products } from "@/src/data/product";
import { Product } from "@/src/types/product";
import { getTranslations } from "next-intl/server";

export default async function CatalogPage() {
  const t = await getTranslations("catalog");
  const items: Product[] = products;

  return (
    <main className="min-h-screen bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10">{t("title")}</h1>

        <CatalogClient products={items} />
      </div>
    </main>
  );
}
