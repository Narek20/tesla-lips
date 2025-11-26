"use client";

import { Product } from "@/src/types/product";
import { useCart } from "@/src/context/cart.context";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function ProductClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const t = useTranslations("product");

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="flex flex-col justify-center">
      <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

      <div className="flex gap-3 mb-6 text-sm">
        <span className="px-4 py-1 rounded-full bg-zinc-900 border border-zinc-800">
          {product.model}
        </span>
        <span className="px-4 py-1 rounded-full bg-zinc-900 border border-zinc-800">
          {product.finish}
        </span>
      </div>

      <p className="text-3xl font-semibold text-red-500 mb-8">
        ${product.price}
      </p>

      {/* Add to cart */}
      <button
        onClick={handleAdd}
        className="px-8 py-4 rounded-full bg-red-600 hover:bg-red-500 text-lg font-semibold transition w-full md:w-auto"
      >
        {added ? t("added") : t("addToCart")}
      </button>

      <hr className="border-zinc-800 my-10" />

      {/* Description */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3">{t("descriptionTitle")}</h2>
        <p className="text-gray-400 leading-relaxed">
          {t("description", {
            model: product.model,
            finish: product.finish,
          })}
        </p>
      </section>

      <hr className="border-zinc-800 my-10" />

      <section>
        <h2 className="text-xl font-semibold mb-3">{t("specsTitle")}</h2>
        <ul className="space-y-2 text-gray-400">
          <li>
            • {t("compatibility")}: {product.model}
          </li>
          <li>
            • {t("finish")}: {product.finish}
          </li>
          <li>• {t("material")}</li>
          <li>
            • {t("installationLabel")}: {t("installationText")}
          </li>
          <li>
            • {t("shippingLabel")}: {t("shippingText")}
          </li>
        </ul>
      </section>
    </div>
  );
}
