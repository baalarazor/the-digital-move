import type { Metadata } from "next";
import { QaDirectory } from "@/components/quality-engineering/qa-expansion";
import { evidence } from "@/lib/quality-expansion-data";
export const metadata: Metadata = { title: "QA Engineering Experience & Demonstrations | The Digital Move", description: "Illustrative examples of prior professional experience and an original proposed technical workflow. These are not claims of client engagements with The Digital Move.", alternates: { canonical: "https://thedigitalmove.com/quality-engineering/case-studies" } };
export default function Page() { return <QaDirectory title="Quality engineering in practice" intro="Illustrative examples of prior professional experience and an original proposed technical workflow. These are not claims of client engagements with The Digital Move." entries={evidence} section="case-studies" />; }
