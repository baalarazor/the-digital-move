"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { FooterSection } from "@/components/sections";

type PageWithHeaderProps = {
  children: React.ReactNode;
};

export function PageWithHeader({ children }: PageWithHeaderProps) {
  const [locale, setLocale] = useState<"en" | "de">("en");
  const pathname = usePathname();

  useEffect(() => {
    const pathLocale = pathname?.startsWith("/de") ? "de" : "en";
    const savedLocale = pathname?.startsWith("/quality-engineering") || pathname?.startsWith("/de/quality-engineering")
      ? pathLocale
      : ((window.localStorage.getItem("tdm-locale") as "en" | "de" | null) ?? "en");
    setLocale(savedLocale);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader locale={locale} setLocale={setLocale} />
      {children}
      <FooterSection locale={locale} />
    </div>
  );
}
