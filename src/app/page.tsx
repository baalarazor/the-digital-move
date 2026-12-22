import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Software Testing & Quality Engineering in Berlin | The Digital Move",
  description:
    "Founder-led software testing, test automation and AI-assisted quality engineering in Berlin. Explore prior experience, services and ways to work together.",
  keywords: [
    "software testing Berlin",
    "quality engineering Berlin",
    "test automation consulting",
    "workflow automation Berlin",
    "digital transformation Berlin",
    "website development Berlin",
    "system integration Berlin",
    "business automation Berlin",
    "The Digital Move Berlin",
  ],
  alternates: {
    canonical: "https://thedigitalmove.com/",
  },
  openGraph: {
    title: "Quality Engineering & Software Testing | The Digital Move",
    description:
      "Founder-led software testing, automation and AI-assisted quality engineering for product teams.",
    url: "https://thedigitalmove.com/",
    siteName: "The Digital Move",
    type: "website",
    images: ["/og-image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quality Engineering & Software Testing | The Digital Move",
    description:
      "Software testing, maintainable automation and AI-assisted quality engineering in Berlin.",
    images: ["/og-image.svg"],
  },
};

export default function Home() {
  return <SiteShell />;
}
