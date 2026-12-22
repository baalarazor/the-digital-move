"use client";

import { useMemo, useState } from "react";

type Props = { locale: "en" | "de" };
const dimensions = ["QA strategy", "Test coverage", "Test automation", "Web, API and mobile testing", "Performance testing", "CI/CD maturity", "Defect management", "Release confidence", "AI adoption", "Quality reporting"];

export function QaMaturityAssessment({ locale }: Props) {
  const isDe = locale === "de";
  const [answers, setAnswers] = useState<number[]>(Array(dimensions.length).fill(0));
  const score = useMemo(() => Math.round((answers.reduce((sum, value) => sum + value, 0) / (dimensions.length * 3)) * 100), [answers]);
  const band = score < 35 ? (isDe ? "Grundlagen schaffen" : "Build the foundations") : score < 70 ? (isDe ? "Struktur entwickeln" : "Build structure") : (isDe ? "Kontinuierlich verbessern" : "Improve continuously");

  return (
    <section aria-labelledby="qa-assessment-title" className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
      <h2 id="qa-assessment-title" className="text-2xl font-semibold text-slate-950">{isDe ? "Anonyme QA-Maturity-Einschätzung" : "Anonymous QA maturity assessment"}</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600">{isDe ? "Bewerten Sie jede Dimension von 0 bis 3. Ihre Antworten bleiben in diesem Browser; Kontaktdaten sind nicht erforderlich." : "Rate each dimension from 0 to 3. Your answers stay in this browser; no contact information is required."}</p>
      <div className="mt-6 space-y-4">
        {dimensions.map((dimension, index) => <label key={dimension} className="grid gap-2 text-sm font-medium text-slate-700 sm:grid-cols-[1fr_auto] sm:items-center"><span>{isDe ? ["QA-Strategie", "Testabdeckung", "Testautomatisierung", "Web-, API- und Mobile-Testing", "Performance-Testing", "CI/CD-Reife", "Fehlermanagement", "Release-Vertrauen", "KI-Einsatz", "Qualitätsreporting"][index] : dimension}</span><select aria-label={dimension} value={answers[index]} onChange={(event) => setAnswers((current) => current.map((value, itemIndex) => itemIndex === index ? Number(event.target.value) : value))} className="rounded-lg border border-slate-300 bg-white px-3 py-2"><option value={0}>0 — {isDe ? "nicht etabliert" : "not established"}</option><option value={1}>1 — {isDe ? "teilweise" : "partial"}</option><option value={2}>2 — {isDe ? "etabliert" : "established"}</option><option value={3}>3 — {isDe ? "gemessen und verbessert" : "measured and improved"}</option></select></label>)}
      </div>
      <div className="mt-8 rounded-2xl border border-blue-200 bg-white p-5"><p className="text-sm font-semibold text-blue-700">{isDe ? "Ihr Ergebnis" : "Your result"}</p><p className="mt-2 text-3xl font-semibold text-slate-950">{score}/100</p><p className="mt-1 font-medium text-slate-800">{band}</p><p className="mt-3 text-sm leading-6 text-slate-600">{score < 35 ? (isDe ? "Beginnen Sie mit Verantwortlichkeiten, Risikopriorisierung und einem kleinen, verlässlichen Regressionstest." : "Start with ownership, risk prioritisation and a small reliable regression suite.") : score < 70 ? (isDe ? "Verbinden Sie Abdeckung, Automatisierung und Reporting mit Ihrem Release-Prozess." : "Connect coverage, automation and reporting to your release process.") : (isDe ? "Vertiefen Sie Performance, KI-gestützte Analyse und kontinuierliche Verbesserungszyklen." : "Deepen performance, AI-assisted analysis and continuous improvement loops.")}</p></div>
      <p className="mt-4 text-xs leading-5 text-slate-500">{isDe ? "Diese Einschätzung ist ein indikatives Selbstassessment und keine formale Zertifizierung." : "This is an indicative self-assessment, not a formal certification."}</p>
    </section>
  );
}
