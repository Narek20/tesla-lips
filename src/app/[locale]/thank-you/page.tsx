import { getTranslations } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";

export default async function ThankYouPage() {
  const t = await getTranslations("checkout");

  return (
    <main className="min-h-screen bg-black text-white py-24 px-6">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">{t("thanksTitle")}</h1>
        <p className="text-gray-400 mb-8">{t("thanksSubtitle")}</p>

        <Link
          href="/catalog"
          className="px-8 py-3 rounded-full bg-red-600 hover:bg-red-500 text-sm font-semibold tracking-wide"
        >
          {t("backToCatalog")}
        </Link>
      </div>
    </main>
  );
}
