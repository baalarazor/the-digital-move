import type { Metadata } from "next";
import { QaDirectory } from "@/components/quality-engineering/qa-expansion";
import { industries } from "@/lib/quality-expansion-data";
export const metadata: Metadata = { title: "Industry-Specific Software Testing | The Digital Move", description: "Choose the industry closest to your product. We define testing priorities around its customer journeys, integrations, data and release risks.", alternates: { canonical: "https://thedigitalmove.com/quality-engineering/industries" } };
export default function Page() { return <QaDirectory title="Quality engineering for the way your industry works" intro="Choose the industry closest to your product. We define testing priorities around its customer journeys, integrations, data and release risks." entries={industries} section="industries" />; }
