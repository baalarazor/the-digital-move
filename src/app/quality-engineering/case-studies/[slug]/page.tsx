import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QaDetail } from "@/components/quality-engineering/qa-expansion";
import { evidence } from "@/lib/quality-expansion-data";
import { qaMetadata } from "@/lib/quality-expansion";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return evidence.map(item => ({ slug: item.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const entry = evidence.find(x => x.slug === slug); if (!entry) return {}; return qaMetadata(entry, "case-studies"); }
export default async function Page({ params }: Props) { const { slug } = await params; const entry = evidence.find(x => x.slug === slug); if (!entry) notFound(); return <QaDetail entry={entry} section="case-studies" />; }
