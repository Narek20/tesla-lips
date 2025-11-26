"use client";

import { useLocale, useTranslations } from "next-intl";
import { useCart } from "@/src/context/cart.context";
import { Link, usePathname } from "@/src/i18n/navigation";
import { useState, useMemo } from "react";

const LOCALE_FLAGS: Record<string, string> = {
  en: "🇺🇸",
  hy: "🇦🇲",
  ru: "🇷🇺",
};

export default function Navbar() {
  const { items } = useCart();
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const count = items.reduce((sum, i) => sum + i.qty, 0);

  const currentFlag = useMemo(() => LOCALE_FLAGS[locale] || "🏳️", [locale]);

  const availableLocales = useMemo(
    () => ["en", "hy", "ru"].filter((lng) => lng !== locale),
    [locale]
  );

  return (
    <header className="w-full bg-black border-b border-zinc-900">
      <div className="max-w-6xl mx-auto py-4 px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-sm sm:text-2xl font-bold">
          <span className="text-red-600">TESLA</span> LIPS
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          {/* Catalog */}
          <Link href="/catalog" className="hover:text-red-500">
            {t("catalog")}
          </Link>

          {/* Cart */}
          <Link href="/cart" className="relative hover:text-red-500">
            {t("cart")}
            {count > 0 && (
              <span className="absolute -top-3 -right-4 rounded-full bg-red-600 text-white text-xs px-2">
                {count}
              </span>
            )}
          </Link>

          {/* Language Switch - Flag Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-700 hover:border-red-500 text-sm"
            >
              <span className="text-lg leading-none">{currentFlag}</span>
              <span className="text-gray-400 text-xs">
                {locale.toUpperCase()}
              </span>
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-28 rounded-xl bg-zinc-900 border border-zinc-800 shadow-lg z-20">
                <ul className="py-1 text-sm">
                  {availableLocales.map((lng) => (
                    <li key={lng}>
                      <Link
                        href={pathname} // same logical route (/catalog, /cart, /products/...)
                        locale={lng} // next-intl navigation injects /en, /hy, /ru
                        className="flex items-center gap-2 px-3 py-2 hover:bg-zinc-800"
                        onClick={() => setOpen(false)}
                      >
                        <span className="text-lg">
                          {LOCALE_FLAGS[lng] || "🏳️"}
                        </span>
                        <span className="text-xs text-gray-300">
                          {lng.toUpperCase()}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
