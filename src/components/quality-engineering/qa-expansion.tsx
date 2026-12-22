import Link from "next/link";
import { PageWithHeader } from "@/components/page-with-header";
import { QaConsultationForm } from "@/components/quality-engineering/qa-consultation-form";
import { QaCredentials } from "@/components/quality-engineering/qa-credentials";
import { relatedQaEntries, serviceGroups } from "@/lib/qa-navigation";
import { qaBase, type QaEntry } from "@/lib/quality-expansion";

const sections = [
  { label: "Overview", href: qaBase },
  { label: "Services", href: `${qaBase}/services` },
  { label: "Industries", href: `${qaBase}/industries` },
  { label: "Experience", href: `${qaBase}/case-studies` },
  { label: "Engagement", href: `${qaBase}/engagement-models` },
];

export function QaFrame({ children }: { children: React.ReactNode }) {
  return <PageWithHeader><main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-10">{children}</main></PageWithHeader>;
}

function EntryCard({ entry, section }: { entry: QaEntry; section: string }) {
  return <Link href={`${qaBase}/${section}/${entry.slug}`} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-blue-700"><h3 className="text-xl font-semibold text-slate-950">{entry.name}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{entry.intro}</p><span className="mt-5 inline-block font-semibold text-blue-700 group-hover:underline">View details →</span></Link>;
}

export function QaDirectory({ title, intro, entries, section }: { title: string; intro: string; entries: QaEntry[]; section: string }) {
  return <QaFrame>
    <header className="pb-10 pt-5"><h1 className="max-w-3xl text-4xl font-semibold text-slate-950 sm:text-5xl">{title}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{intro}</p></header>
    {section === "services" ? serviceGroups.map((group) => <section key={group.title} className="border-t border-slate-200 py-10"><h2 className="text-3xl font-semibold text-slate-950">{group.title}</h2><p className="mt-3 max-w-2xl text-slate-600">{group.description}</p><div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{group.slugs.flatMap((slug) => entries.find((entry) => entry.slug === slug) ?? []).map((entry) => <EntryCard key={entry.slug} entry={entry} section={section} />)}</div></section>) : <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{entries.map((entry) => <EntryCard key={entry.slug} entry={entry} section={section} />)}</div>}
    <QaCallout sourceLabel={title} />
  </QaFrame>;
}

function QaCallout({ initialInterest, sourceLabel }: { initialInterest?: string; sourceLabel?: string }) {
  return <section id="qa-consultation" className="mt-16 rounded-3xl border border-blue-100 bg-blue-50 p-7 sm:p-9"><h2 className="text-3xl font-semibold text-slate-950">Tell us what you are building</h2><p className="mt-3 max-w-2xl text-slate-600">Share your product and the quality challenge. We will reply with a practical next step.</p><p className="mb-7 mt-3 text-sm text-slate-600">Prefer email? <a href="mailto:baalamurugan.sc@thedigitalmove.com" className="font-semibold text-blue-700 underline">baalamurugan.sc@thedigitalmove.com</a></p><QaConsultationForm locale="en" initialInterest={initialInterest} sourceLabel={sourceLabel} /></section>;
}

function RelatedLinks({ entry, section }: { entry: QaEntry; section: string }) {
  const related = relatedQaEntries(entry, section);
  return <section className="mt-12 border-t border-slate-200 pt-9"><h2 className="text-2xl font-semibold text-slate-950">Related QA work</h2><div className="mt-5 grid gap-8 sm:grid-cols-2"><div><h3 className="text-sm font-bold uppercase tracking-wider text-blue-700">Services</h3><ul className="mt-3 space-y-3">{related.services.map((item) => <li key={item.slug}><Link href={`${qaBase}/services/${item.slug}`} className="font-medium text-slate-800 underline decoration-blue-200 underline-offset-4 hover:text-blue-700">{item.name} ↗</Link></li>)}</ul></div><div><h3 className="text-sm font-bold uppercase tracking-wider text-blue-700">Industries</h3><ul className="mt-3 space-y-3">{related.industries.map((item) => <li key={item.slug}><Link href={`${qaBase}/industries/${item.slug}`} className="font-medium text-slate-800 underline decoration-blue-200 underline-offset-4 hover:text-blue-700">{item.name} ↗</Link></li>)}</ul></div></div></section>;
}

export function QaDetail({ entry, section }: { entry: QaEntry; section: string }) {
  return <QaFrame>
    <nav aria-label="Breadcrumb" className="mt-2 text-sm text-slate-600"><Link href={qaBase} className="underline">Quality Engineering</Link> / <Link href={`${qaBase}/${section}`} className="underline">{section === "case-studies" ? "Experience" : section === "services" ? "Services" : "Industries"}</Link> / {entry.name}</nav>
    <header className="mt-8 rounded-3xl border border-blue-100 bg-blue-50 p-8 sm:p-12"><p className="text-sm font-semibold uppercase tracking-wide text-blue-700">{entry.kind || entry.label || "Quality engineering"}</p><h1 className="mt-4 max-w-4xl text-4xl font-semibold text-slate-950 sm:text-5xl">{entry.headline}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{entry.intro}</p><a href="#qa-consultation" className="mt-7 inline-flex rounded-full bg-blue-600 px-5 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Tell us what you are building</a></header>
    {entry.challenge && <section className="mt-12"><h2 className="text-2xl font-semibold">Context and challenge</h2><p className="mt-4 max-w-3xl leading-7 text-slate-600">{entry.challenge}</p></section>}
    {entry.risks && entry.risks.length > 0 && <section className="mt-12"><h2 className="text-2xl font-semibold">The moments worth testing</h2><ul className="mt-5 grid gap-3 md:grid-cols-2">{entry.risks.map((item) => <li key={item} className="rounded-xl border border-slate-200 p-4 text-slate-600">{item}</li>)}</ul></section>}
    {entry.coverage && entry.coverage.length > 0 && <section className="mt-12"><h2 className="text-2xl font-semibold">What we would look at</h2><ul className="mt-5 grid gap-3 md:grid-cols-2">{entry.coverage.map((item) => <li key={item} className="rounded-xl bg-blue-50 p-4 text-slate-600">{item}</li>)}</ul></section>}
    {entry.approach && <section className="mt-12"><h2 className="text-2xl font-semibold">Approach</h2><p className="mt-4 max-w-3xl leading-7 text-slate-600">{entry.approach}</p></section>}
    {entry.deliverables && <section className="mt-12"><h2 className="text-2xl font-semibold">Useful outputs</h2><p className="mt-4 max-w-3xl leading-7 text-slate-600">{entry.deliverables}</p></section>}
    {entry.lessons && <section className="mt-12"><h2 className="text-2xl font-semibold">Lessons</h2><p className="mt-4 max-w-3xl leading-7 text-slate-600">{entry.lessons}</p></section>}
    {entry.limitation && <aside className="mt-10 rounded-xl border border-blue-100 bg-blue-50 p-5"><h2 className="font-semibold text-slate-950">Scope and limitations</h2><p className="mt-2 text-sm leading-6 text-slate-600">{entry.limitation}</p></aside>}
    {entry.faqs && entry.faqs.length > 0 && <section className="mt-12"><h2 className="text-2xl font-semibold">Frequently asked questions</h2><div className="mt-5 space-y-3">{entry.faqs.map((faq) => <details key={faq.question} className="rounded-xl border border-slate-200 p-4"><summary className="cursor-pointer font-semibold">{faq.question}</summary><p className="mt-3 text-slate-600">{faq.answer}</p></details>)}</div></section>}
    <RelatedLinks entry={entry} section={section} />
    <nav aria-label="More quality engineering pages" className="mt-12 flex flex-wrap gap-3">{sections.slice(1).map((item) => <Link key={item.href} href={item.href} className="rounded-full border border-blue-200 px-4 py-3 text-blue-700 hover:bg-blue-50">{item.label}</Link>)}</nav>
    <QaCallout initialInterest={section === "services" ? entry.name : relatedQaEntries(entry, section).services[0]?.name} sourceLabel={entry.name} />
  </QaFrame>;
}

const engagementModels = [
  ["Focused QA Assessment", "Critical journey review, prioritized findings and next steps."],
  ["Project-based Testing", "Scoped testing for an agreed feature or release."],
  ["Automation & Framework Setup", "A reviewable suite, architecture notes and CI plan."],
  ["Fractional QA Lead", "Senior direction, risk review and mentoring within an agreed scope."],
  ["Dedicated QA Support", "Scoped capacity and handover subject to availability."],
  ["AI Quality Evaluation", "Rubrics, representative scenarios and reviewed observations."],
];

export function QaEngagement() {
  return <QaFrame><header className="pb-10 pt-5"><h1 className="max-w-3xl text-4xl font-semibold sm:text-5xl">Choose the quality support that fits your next milestone.</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">Agree a context, a clear scope and useful deliverables, then choose the level of involvement that makes sense.</p></header><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{engagementModels.map(([name, description]) => <article key={name} className="rounded-2xl border border-slate-200 p-6"><h2 className="text-xl font-semibold">{name}</h2><p className="mt-3 leading-7 text-slate-600">{description}</p><a href={`?interest=${encodeURIComponent(name)}#qa-consultation`} className="mt-5 inline-block font-semibold text-blue-700 underline">Discuss this option</a></article>)}</div><QaCredentials /><QaCallout sourceLabel="Engagement models" /></QaFrame>;
}
