"use client";

import { useCart } from "@/src/context/cart.context";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/src/i18n/navigation";

export default function CartClient() {
  const { items, increase, decrease, removeItem, total } = useCart();
  const t = useTranslations("cart");
  const locale = useLocale();

  if (items.length === 0) {
    return (
      <div className="text-center py-32 text-gray-400">
        <p className="text-xl">{t("empty")}</p>
        <Link
          href="/catalog"
          locale={locale}
          className="text-red-500 underline mt-3 inline-block"
        >
          {t("goToCatalog")}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {items.map((item) => (
        <div
          key={item.product.id}
          className="flex items-center gap-6 bg-zinc-900 border border-zinc-800 p-5 rounded-2xl"
        >
          <div className="relative w-32 h-32 rounded-xl overflow-hidden">
            <Image
              src={item.product.img}
              alt={item.product.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex-1">
            <h2 className="text-lg font-semibold">{item.product.name}</h2>
            <p className="text-gray-400 text-sm">
              {item.product.model} • {item.product.finish}
            </p>

            <div className="flex items-center gap-4 mt-4">
              <button
                onClick={() => decrease(item.product.id)}
                className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center"
              >
                –
              </button>

              <span className="text-xl font-medium">{item.qty}</span>

              <button
                onClick={() => increase(item.product.id)}
                className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          <div className="text-right">
            <p className="text-xl font-semibold text-red-500">
              ${item.product.price * item.qty}
            </p>

            <button
              onClick={() => removeItem(item.product.id)}
              className="text-gray-400 text-sm underline hover:text-red-500 mt-2"
            >
              {t("remove")}
            </button>
          </div>
        </div>
      ))}

      {/* Checkout box */}
      <div className="border-t border-zinc-800 pt-8 flex justify-between items-center">
        <div>
          <p className="text-gray-400">{t("total")}</p>
          <p className="text-3xl font-bold text-red-500">${total}</p>
        </div>

        <Link
          href="/checkout"
          locale={locale}
          className="px-8 py-4 bg-red-600 hover:bg-red-500 rounded-full font-semibold text-lg"
        >
          {t("checkout")}
        </Link>
      </div>
    </div>
  );
}
