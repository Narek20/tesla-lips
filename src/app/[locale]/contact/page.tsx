import { getTranslations } from "next-intl/server";

export default async function ContactPage() {
  const t = await getTranslations("contact");

  return (
    <main className="min-h-screen bg-black text-white py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">{t("title")}</h1>
        <p className="text-gray-400 mb-10 max-w-2xl">{t("subtitle")}</p>

        <div className="grid md:grid-cols-[1.3fr,0.7fr] gap-10">
          {/* Form */}
          <form className="space-y-5">
            <div>
              <label className="block text-sm mb-1 text-gray-300">
                {t("nameLabel")}
              </label>
              <input
                type="text"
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
                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500"
                placeholder={t("emailPlaceholder")}
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-gray-300">
                {t("messageLabel")}
              </label>
              <textarea
                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-red-500 min-h-[140px] resize-none"
                placeholder={t("messagePlaceholder")}
              />
            </div>

            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-red-600 hover:bg-red-500 text-sm font-semibold tracking-wide"
            >
              {t("send")}
            </button>

            <p className="text-xs text-gray-500">{t("disclaimer")}</p>
          </form>

          {/* Info block */}
          <aside className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4 text-sm text-gray-300">
            <h2 className="text-lg font-semibold mb-2">{t("infoTitle")}</h2>
            <p>{t("infoText")}</p>

            <div className="mt-4 space-y-1">
              <p>
                <span className="text-gray-400">{t("locationLabel")} </span>
                {t("location")}
              </p>
              <p>
                <span className="text-gray-400">{t("emailLabel")} </span>
                n.hovo2002@gmail.com
              </p>
              <p>
                <span className="text-gray-400">{t("phoneLabel")} </span>
                +374 77 81 00 19
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
