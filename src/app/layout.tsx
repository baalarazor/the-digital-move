import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StructuredData } from "./structured-data";
import { DeferredAnalytics } from "@/components/deferred-analytics";

export const metadata: Metadata = {
  title: "The Digital Move | Quality Engineering, AI Automation and Digital Development",
  description: "The Digital Move is a Berlin-based AI-powered technology and quality engineering partner for German and European businesses.",
  keywords: [
    "website development Berlin",
    "AI automation Berlin",
    "quality engineering Germany",
    "managed QA outsourcing",
    "software testing Berlin",
    "SEO agency Berlin",
    "business automation Germany",
    "AI chatbot Germany",
    "digital transformation consultant Germany",
    "custom website development",
    "Google Business Profile optimization",
    "small business website Germany",
    "The Digital Move",
  ],
  metadataBase: new URL("https://thedigitalmove.com"),
  alternates: {
    canonical: "https://thedigitalmove.com",
    languages: {
      en: "https://thedigitalmove.com",
      de: "https://thedigitalmove.com/de",
    },
  },
  openGraph: {
    title: "The Digital Move | Quality Engineering, AI and Digital Development",
    description: "Managed quality engineering, AI automation, digital development and system integration for German and European businesses.",
    url: "https://thedigitalmove.com",
    siteName: "The Digital Move",
    locale: "en_US",
    type: "website",
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Digital Move | Quality Engineering, AI and Digital Development",
    description: "Managed QA, software testing, AI automation and digital development for ambitious businesses.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = { themeColor: "#2563eb" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full bg-[linear-gradient(180deg,_#fbf7f0_0%,_#f5efe7_100%)] text-slate-950">
        <DeferredAnalytics measurementId={process.env.NEXT_PUBLIC_GA_ID ?? "G-ES538VSWD8"} />
        {children}
        <StructuredData />
      </body>
    </html>
  );
}
