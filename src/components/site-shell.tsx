"use client";

import dynamic from "next/dynamic";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import {
  FounderLinkSection,
  HeroSection,
  TrustSection,
} from "@/components/home-above-fold";
import { SiteHeader } from "@/components/site-header";
import { QaHomeIntro } from "@/components/quality-engineering/qa-home-intro";

const AboutSection = dynamic(() => import("@/components/sections").then((mod) => mod.AboutSection));
const BlogSection = dynamic(() => import("@/components/sections").then((mod) => mod.BlogSection));
const CTASection = dynamic(() => import("@/components/sections").then((mod) => mod.CTASection));
const ContactSection = dynamic(() => import("@/components/sections").then((mod) => mod.ContactSection));
const FAQSection = dynamic(() => import("@/components/sections").then((mod) => mod.FAQSection));
const FooterSection = dynamic(() => import("@/components/sections").then((mod) => mod.FooterSection));
const IndustriesSection = dynamic(() => import("@/components/sections").then((mod) => mod.IndustriesSection));
const ProcessSection = dynamic(() => import("@/components/sections").then((mod) => mod.ProcessSection));
const ServicesSection = dynamic(() => import("@/components/sections").then((mod) => mod.ServicesSection));
const WhyChooseUsSection = dynamic(() => import("@/components/sections").then((mod) => mod.WhyChooseUsSection));

const DeferredChatbot = dynamic(
  () => import("@/components/chatbot").then((mod) => mod.Chatbot),
  { loading: () => null },
);

export function SiteShell() {
  const [locale, setLocale] = useState<"en" | "de">("en");
  const [cookieAccepted, setCookieAccepted] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLocale = (window.localStorage.getItem("tdm-locale") as "en" | "de" | null) ?? "en";
    const savedCookieConsent = window.localStorage.getItem("tdm-cookie-consent") === "accepted";

    setLocale(savedLocale);
    setCookieAccepted(savedCookieConsent);
    setMounted(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;

    const onScroll = () => setShowBackToTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [locale]);

  useEffect(() => {
    window.localStorage.setItem("tdm-locale", locale);
  }, [locale]);

  const acceptCookies = () => {
    window.localStorage.setItem("tdm-cookie-consent", "accepted");
    setCookieAccepted(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300">
      {mounted ? <div className="fixed inset-x-0 top-0 z-50 h-1 bg-blue-600" /> : null}
      <SiteHeader locale={locale} setLocale={setLocale} />

      <main id="home">
        {locale === "en" ? <QaHomeIntro /> : <>
          <HeroSection locale={locale} />
          <FounderLinkSection />
          <TrustSection locale={locale} />
          <AboutSection locale={locale} />
          <ServicesSection locale={locale} />
          <IndustriesSection locale={locale} />
          <WhyChooseUsSection locale={locale} />
          <ProcessSection locale={locale} />
          <BlogSection locale={locale} />
          <FAQSection locale={locale} />
          <CTASection locale={locale} />
          <ContactSection locale={locale} />
        </>}
      </main>

      <FooterSection locale={locale} />
      <DeferredChatbot />


      {showBackToTop ? (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-24 right-6 z-40 inline-flex items-center rounded-full border border-slate-200 bg-white p-4 text-slate-700 shadow-lg transition hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      ) : null}

      {!cookieAccepted ? (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-4 py-4 shadow-2xl backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              We use cookies to improve your experience and remember your theme preferences.
            </p>
            <button onClick={acceptCookies} className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
              Accept Cookies
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
