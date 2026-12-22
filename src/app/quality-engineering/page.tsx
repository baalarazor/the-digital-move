import type { Metadata } from "next";
import { QaLanding } from "@/components/quality-engineering/qa-landing";
import { JsonLd } from "@/components/json-ld";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Software Testing & Quality Engineering in Berlin | The Digital Move",
  description: "Independent software testing, Playwright automation, QA consulting and AI quality evaluation for startups and engineering teams. Based in Berlin.",
  alternates: { canonical: "https://thedigitalmove.com/quality-engineering" },
};

export default function QualityEngineeringPage() { return <><QaLanding /><JsonLd data={buildBreadcrumbSchema([{ name: "Home", url: "https://thedigitalmove.com/" }, { name: "Quality Engineering", url: "https://thedigitalmove.com/quality-engineering" }])} /><JsonLd data={buildServiceSchema({ name: "Quality Engineering", description: "Independent software testing, automation and AI quality evaluation.", url: "https://thedigitalmove.com/quality-engineering", serviceType: "Quality Engineering" })} /></>; }
