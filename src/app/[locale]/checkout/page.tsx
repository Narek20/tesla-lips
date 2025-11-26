import CheckoutClient from "@/src/components/checkout/CheckoutClient";
import { getTranslations } from "next-intl/server";

export default async function CheckoutPage() {
  const t = await getTranslations("checkout");

  return (
    <main className="min-h-screen bg-black text-white py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-3">{t("title")}</h1>
        <p className="text-gray-400 mb-10">{t("subtitle")}</p>

        <CheckoutClient />
      </div>
    </main>
  );
}
