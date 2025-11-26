"use client";

import { Link, usePathname } from "@/src/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

export default function Footer() {
  const locale = useLocale();
  const t = useTranslations("footer");
  const pathname = usePathname();

  return (
    <footer className="w-full bg-black border-t border-zinc-900 mt-16 py-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12">
        {/* Brand + Description */}
        <div>
          <h2 className="text-2xl font-bold">
            <span className="text-red-600">TESLA</span> LIPS
          </h2>
          <p className="text-gray-400 mt-4 text-sm leading-relaxed">
            {t("description")}
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 mb-3">
            {t("navigation")}
          </h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>
              <Link href="/catalog" className="hover:text-red-500">
                {t("catalog")}
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-red-500">
                {t("cart")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-red-500">
                {t("contact")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Company Info */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 mb-3">
            {t("company")}
          </h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>{t("location")}</li>
            <li>{t("email")}: n.hovo2002@gmail.com</li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-10 pt-6 border-t border-zinc-900 text-gray-500 text-xs text-center">
        © {new Date().getFullYear()} Tesla Lips. {t("rights")}
      </div>
    </footer>
  );
}
