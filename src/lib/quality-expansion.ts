export type QaEntry = { slug: string; name: string; headline: string; intro: string; risks?: string[]; coverage?: string[]; deliverables?: string; approach?: string; faqs?: { question: string; answer: string }[]; limitation?: string; label?: string; challenge?: string; lessons?: string; kind?: string };

export const qaBase = "/quality-engineering";
export const qaContact = `${qaBase}#qa-consultation`;
export const qaReviewSlugs = new Set(["accessibility-testing", "security-testing", "digital-health", "data-analytics", "checkout-automation-scale", "regression-cycle-improvement", "cross-platform-checkout"]);

export function qaMetadata(entry: QaEntry, section: string) {
  const url = `https://thedigitalmove.com${qaBase}/${section}/${entry.slug}`;
  return { title: `${entry.name} | The Digital Move`, description: entry.intro, alternates: { canonical: url }, robots: qaReviewSlugs.has(entry.slug) ? { index: false, follow: false } : undefined, openGraph: { title: `${entry.name} | The Digital Move`, description: entry.intro, url } };
}
