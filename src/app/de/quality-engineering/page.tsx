import type { Metadata } from "next";
import { PageWithHeader } from "@/components/page-with-header";
import { QualityEngineeringLanding } from "@/components/quality-engineering/quality-page";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = { title: "Quality Engineering und Managed QA | The Digital Move", description: "Managed Quality Engineering und Software-Testing für deutsche und europäische Unternehmen.", robots: { index: false, follow: false }, alternates: { canonical: "https://thedigitalmove.com/de/quality-engineering" } };
export default function GermanQualityEngineeringPage() { return <PageWithHeader><QualityEngineeringLanding locale="de" /><JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "Quality Engineering", url: "https://thedigitalmove.com/de/quality-engineering", inLanguage: "de" }} /></PageWithHeader>; }
