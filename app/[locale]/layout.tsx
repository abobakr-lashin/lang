// app/[locale]/layout.tsx

import type { ReactNode } from "react";
import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Zia Vision",
  description: "Creative digital studio",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  const dir = locale === "ar" ? "rtl" : "ltr";
  const messages = await getMessages({ locale });

  return (
    <div lang={locale} dir={dir} className="min-h-screen bg-white text-gray-900 antialiased">
      <NextIntlClientProvider messages={messages}>
        <main>{children}</main>
      </NextIntlClientProvider>
    </div>
  );
}
