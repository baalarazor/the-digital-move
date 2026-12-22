import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageWithHeader } from "@/components/page-with-header";
import { QualityServicePage } from "@/components/quality-engineering/quality-page";
import { getQualityService, qualitySlugs } from "@/lib/quality-engineering";
import { JsonLd } from "@/components/json-ld";
import { buildBreadcrumbSchema, buildFaqSchema, buildServiceSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return qualitySlugs.map((slug) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const service = getQualityService("en", slug); if (!service) return { title: "Quality Engineering Service | The Digital Move" }; return { title: `${service.name} | The Digital Move`, description: service.summary, alternates: { canonical: `https://thedigitalmove.com/quality-engineering/${slug}` } }; }
export default async function QualityServiceRoute({ params }: Props) { const { slug } = await params; const service = getQualityService("en", slug); if (!service) notFound(); const url = `https://thedigitalmove.com/quality-engineering/${slug}`; return <PageWithHeader><QualityServicePage locale="en" slug={slug} /><JsonLd data={buildBreadcrumbSchema([{ name: "Home", url: "https://thedigitalmove.com/" }, { name: "Quality Engineering", url: "https://thedigitalmove.com/quality-engineering" }, { name: service.name, url }])} /><JsonLd data={buildServiceSchema({ name: service.name, description: service.summary, url, serviceType: "Software Testing" })} /><JsonLd data={buildFaqSchema(service.faqs)} /></PageWithHeader>; }
