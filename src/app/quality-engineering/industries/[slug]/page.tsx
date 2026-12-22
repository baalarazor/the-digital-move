import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QaDetail } from "@/components/quality-engineering/qa-expansion";
import { industries } from "@/lib/quality-expansion-data";
import { qaMetadata } from "@/lib/quality-expansion";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return industries.map(item => ({ slug: item.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const entry = industries.find(x => x.slug === slug); if (!entry) return {}; return qaMetadata(entry, "industries"); }
export default async function Page({ params }: Props) { const { slug } = await params; const entry = industries.find(x => x.slug === slug); if (!entry) notFound(); return <QaDetail entry={entry} section="industries" />; }
