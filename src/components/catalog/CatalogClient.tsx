"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Product } from "@/src/types/product";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";

interface CatalogClientProps {
  products: Product[];
}

export default function CatalogClient({ products }: CatalogClientProps) {
  const t = useTranslations("catalog");
  const locale = useLocale();

  const models = ["Model 3", "Model Y", "Model S", "Model X"];
  const finishes = ["Carbon", "Gloss Black", "Matte Black"];

  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [selectedFinish, setSelectedFinish] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        return (
          (!selectedModel || p.model === selectedModel) &&
          (!selectedFinish || p.finish === selectedFinish)
        );
      }),
    [products, selectedModel, selectedFinish]
  );

  return (
    <>
      {/* Filters */}
      <div className="flex flex-wrap gap-6 mb-12">
        <div>
          <p className="text-sm mb-2 text-gray-400">{t("filters.model")}</p>
          <div className="flex gap-3 flex-wrap">
            {models.map((m) => (
              <button
                key={m}
                onClick={() => setSelectedModel(m === selectedModel ? null : m)}
                className={`px-4 py-2 rounded-full border ${
                  selectedModel === m
                    ? "border-red-600 bg-red-600 text-white"
                    : "border-zinc-700 hover:border-red-500"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm mb-2 text-gray-400">{t("filters.finish")}</p>
          <div className="flex gap-3 flex-wrap">
            {finishes.map((f) => (
              <button
                key={f}
                onClick={() =>
                  setSelectedFinish(f === selectedFinish ? null : f)
                }
                className={`px-4 py-2 rounded-full border ${
                  selectedFinish === f
                    ? "border-red-600 bg-red-600 text-white"
                    : "border-zinc-700 hover:border-red-500"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filtered.map((p) => (
          <Link
            key={p.id}
            href={`/${locale}/products/${p.slug}`}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-red-600 transition"
          >
            <Image
              src={p.img}
              alt={p.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-5">
              <h3 className="font-medium text-lg mb-2">{p.name}</h3>
              <p className="text-sm text-gray-400 mb-2">
                {p.model} • {p.finish}
              </p>
              <p className="font-semibold text-red-500">${p.price}</p>
            </div>
          </Link>
        ))}

        {filtered.length === 0 && (
          <p className="text-gray-500 col-span-full text-center pt-20">
            {t("noResults")}
          </p>
        )}
      </div>
    </>
  );
}
