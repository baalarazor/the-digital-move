import type { Metadata } from "next";
import { QaDirectory } from "@/components/quality-engineering/qa-expansion";
import { services } from "@/lib/quality-expansion-data";
export const metadata: Metadata = { title: "QA & Software Testing Services | The Digital Move", description: "Find the right support for your release, automation architecture or AI product. Explore specialized services or start with a quality assessment.", alternates: { canonical: "https://thedigitalmove.com/quality-engineering/services" } };
export default function Page() { return <QaDirectory title="Software testing and quality engineering services" intro="Find the right support for your release, automation architecture or AI product. Explore specialized services or start with a quality assessment." entries={services} section="services" />; }
