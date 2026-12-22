import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageWithHeader } from "@/components/page-with-header";
import { QualityServicePage } from "@/components/quality-engineering/quality-page";
import { getQualityService, qualitySlugs } from "@/lib/quality-engineering";
import { JsonLd } from "@/components/json-ld";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return qualitySlugs.map((slug) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const service = getQualityService("de", slug); if (!service) return { title: "Quality Engineering Leistung | The Digital Move" }; return { title: `${service.name} | The Digital Move`, description: service.summary, robots: { index: false, follow: false }, alternates: { canonical: `https://thedigitalmove.com/de/quality-engineering/${slug}` } }; }
export default async function GermanQualityServiceRoute({ params }: Props) { const { slug } = await params; const service = getQualityService("de", slug); if (!service) notFound(); return <PageWithHeader><QualityServicePage locale="de" slug={slug} /><JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: service.name, description: service.summary, url: `https://thedigitalmove.com/de/quality-engineering/${slug}`, inLanguage: "de" }} /></PageWithHeader>; }
