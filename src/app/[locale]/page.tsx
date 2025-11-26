import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";

const featuredProducts = [
  {
    slug: "model-3-carbon-front-lip",
    nameKey: "Model 3 front lip",
    price: 349,
  },
  {
    slug: "model-y-gloss-diffuser",
    nameKey: "Model Y carbon diffuser",
    price: 399,
  },
  {
    slug: "model-s-side-skirts",
    nameKey: "Model s side skirts",
    price: 429,
  },
];

export default async function HomePage() {
  const t = await getTranslations("home");
  const locale = await getLocale();

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="max-w-6xl mx-auto px-4 py-16">
        {/* You already have Navbar globally, so header here is optional.
            If you keep it, you can also translate it later. */}
        <div className="grid md:grid-cols-[1.3fr,0.7fr] gap-12 items-center">
          {/* Hero */}
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {t("heroTitle1")}{" "}
              <span className="text-red-500">{t("heroTitle2")}</span>{" "}
              {t("heroTitle3")}
              <br />
              {t("heroTitle4")}
            </h1>
            <p className="text-gray-400 mb-8 max-w-xl">{t("heroText")}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href={`/${locale}/catalog`}
                className="px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 text-sm font-semibold tracking-wide"
              >
                {t("browseCatalog")}
              </Link>
              <button className="px-6 py-3 rounded-full border border-gray-700 text-sm font-medium hover:border-red-500 hover:text-red-500 transition">
                {t("requestCustomKit")}
              </button>
            </div>
          </div>

          {/* Featured products */}
          <aside className="bg-zinc-900/70 border border-zinc-800 rounded-3xl p-6 md:p-8">
            <h2 className="text-lg font-semibold mb-4">{t("featured")}</h2>
            <ul className="space-y-4">
              {featuredProducts.map((p) => (
                <li
                  key={p.slug}
                  className="flex items-center justify-between gap-3"
                >
                  <div>
                    <Link
                      href={`/${locale}/products/${p.slug}`}
                      className="font-medium hover:text-red-500 transition"
                    >
                      {p.nameKey}
                    </Link>
                  </div>
                  <div className="text-sm font-semibold">
                    ${p.price.toFixed(0)}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 text-right">
              <Link
                href={`/${locale}/catalog`}
                className="text-xs uppercase tracking-[0.2em] text-gray-400 hover:text-red-500"
              >
                {t("viewFullCatalog")}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
