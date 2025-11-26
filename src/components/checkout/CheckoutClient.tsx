"use client";

import { useCart } from "@/src/context/cart.context";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface CheckoutFormState {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
}

export default function CheckoutClient() {
  const { items, total, clear } = useCart();
  const t = useTranslations("checkout");
  const locale = useLocale();
  const router = useRouter();

  const [form, setForm] = useState<CheckoutFormState>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    notes: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange =
    (field: keyof CheckoutFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name || !form.email || !form.address) {
      setError(t("validationRequired"));
      return;
    }

    if (items.length === 0) {
      setError(t("validationEmptyCart"));
      return;
    }

    setSubmitting(true);
    try {
      // In real life: send to backend /payment /order API here
      console.log("ORDER DATA:", {
        customer: form,
        items,
        total,
      });

      clear();
      router.push(`/${locale}/thank-you`);
    } catch (err) {
      console.error(err);
      setError(t("errorGeneric"));
      setSubmitting(false);
    }
  };

  return (
    <div className="grid md:grid-cols-[1.3fr,0.7fr] gap-10">
      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="rounded-xl border border-red-700 bg-red-950/40 text-red-200 text-sm px-4 py-3">
            {error}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1 text-gray-300">
              {t("nameLabel")}
            </label>
            <input
              type="text"
              value={form.name}
              onChange={handleChange("name")}
              className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500"
              placeholder={t("namePlaceholder")}
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-gray-300">
              {t("emailLabel")}
            </label>
            <input
              type="email"
              value={form.email}
              onChange={handleChange("email")}
              className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500"
              placeholder={t("emailPlaceholder")}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1 text-gray-300">
            {t("phoneLabel")}
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={handleChange("phone")}
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500"
            placeholder={t("phonePlaceholder")}
          />
        </div>

        <div>
          <label className="block text-sm mb-1 text-gray-300">
            {t("addressLabel")}
          </label>
          <input
            type="text"
            value={form.address}
            onChange={handleChange("address")}
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500"
            placeholder={t("addressPlaceholder")}
          />
        </div>

        <div>
          <label className="block text-sm mb-1 text-gray-300">
            {t("cityLabel")}
          </label>
          <input
            type="text"
            value={form.city}
            onChange={handleChange("city")}
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500"
            placeholder={t("cityPlaceholder")}
          />
        </div>

        <div>
          <label className="block text-sm mb-1 text-gray-300">
            {t("notesLabel")}
          </label>
          <textarea
            value={form.notes}
            onChange={handleChange("notes")}
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500 min-h-[120px] resize-none"
            placeholder={t("notesPlaceholder")}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="px-8 py-3 rounded-full bg-red-600 hover:bg-red-500 disabled:opacity-60 disabled:cursor-not-allowed text-sm font-semibold tracking-wide"
        >
          {submitting ? t("processing") : t("placeOrder")}
        </button>
      </form>

      {/* Summary */}
      <aside className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-fit">
        <h2 className="text-lg font-semibold mb-4">{t("summaryTitle")}</h2>

        {items.length === 0 ? (
          <p className="text-gray-500 text-sm">{t("summaryEmpty")}</p>
        ) : (
          <>
            <ul className="space-y-3 mb-4 text-sm">
              {items.map((item) => (
                <li
                  key={item.product.id}
                  className="flex justify-between gap-3 text-gray-300"
                >
                  <span>
                    {item.product.name} × {item.qty}
                  </span>
                  <span className="text-red-500">
                    ${item.product.price * item.qty}
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-t border-zinc-800 pt-4 mt-4 text-sm">
              <div className="flex justify-between mb-2 text-gray-400">
                <span>{t("subtotal")}</span>
                <span>${total}</span>
              </div>
              <div className="flex justify-between mb-2 text-gray-400">
                <span>{t("shipping")}</span>
                <span>{t("shippingValue")}</span>
              </div>
              <div className="flex justify-between mt-3 text-base font-semibold">
                <span>{t("total")}</span>
                <span>${total}</span>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
