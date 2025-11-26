import CartClient from "@/src/components/cart/CartClient";
import { getTranslations } from "next-intl/server";

export default async function CartPage() {
  const t = await getTranslations("cart");

  return (
    <main className="min-h-screen bg-black text-white py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-10">{t("yourCart")}</h1>
        <CartClient />
      </div>
    </main>
  );
}
