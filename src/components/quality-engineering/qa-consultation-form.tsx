"use client";

import { FormEvent, useEffect, useState } from "react";
import { allQaInterests, qaInterestLabel, serviceGroups, services } from "@/lib/qa-navigation";

type Props = { locale: "en" | "de"; initialInterest?: string; sourceLabel?: string };

export function QaConsultationForm({ locale, initialInterest = "", sourceLabel }: Props) {
  const isDe = locale === "de";
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [selectedInterest, setSelectedInterest] = useState(initialInterest);
  const label = (en: string, de: string) => isDe ? de : en;

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("interest");
    setSelectedInterest(fromUrl && allQaInterests().includes(fromUrl) ? fromUrl : initialInterest);
  }, [initialInterest]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    if (!formElement.reportValidity()) return;
    setStatus("sending");
    const form = new FormData(formElement);
    const payload = {
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      company: String(form.get("company") ?? "").trim(),
      message: [
        `QA interest: ${String(form.get("interest") || "Not specified")}`,
        ...(sourceLabel ? [`Page: ${sourceLabel}`] : []),
        `Project context: ${String(form.get("message") || "")}`,
      ].join("\n"),
    };
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok || result?.success !== true) throw new Error("Delivery failed");
      formElement.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const field = "mt-2 min-h-12 w-full rounded-xl border border-[#bfdbfe] bg-[#ffffff] px-4 py-3 text-[#1f2937] outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#bfdbfe]";
  return <form onSubmit={submit} className="space-y-5" aria-describedby="qa-form-privacy">
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="block text-sm font-semibold text-[#1e3a8a]">{label("Your name", "Ihr Name")}<input name="name" required autoComplete="name" className={field} /></label>
      <label className="block text-sm font-semibold text-[#1e3a8a]">{label("Work email", "Geschäftliche E-Mail")}<input name="email" required type="email" autoComplete="email" className={field} /></label>
    </div>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="block text-sm font-semibold text-[#1e3a8a]">{label("Company (optional)", "Unternehmen (optional)")}<input name="company" autoComplete="organization" className={field} /></label>
      <label className="block text-sm font-semibold text-[#1e3a8a]">{label("What do you need help with?", "Wobei benötigen Sie Hilfe?")}<select name="interest" className={field} value={selectedInterest} onChange={(event) => setSelectedInterest(event.target.value)}><option value="">{label("Choose if you know", "Auswählen, falls bekannt")}</option>{initialInterest && !allQaInterests().includes(initialInterest) && <option value={initialInterest}>{initialInterest}</option>}{serviceGroups.map((group) => <optgroup key={group.title} label={isDe ? ({ "Software Testing": "Software-Testing", "AI-native QA": "KI-gestützte QA", "QA Consulting & Outsourcing": "QA-Beratung und Outsourcing" } as Record<string, string>)[group.title] : group.title}>{group.slugs.map((slug) => { const service = services.find((item) => item.slug === slug); return service ? <option key={slug} value={service.name}>{qaInterestLabel(service.name, locale)}</option> : null; })}</optgroup>)}<optgroup label={label("Engagement options", "Zusammenarbeit")}>{allQaInterests().slice(services.length).map((interest) => <option key={interest} value={interest}>{qaInterestLabel(interest, locale)}</option>)}</optgroup><option value="Not sure yet">{label("Not sure yet", "Noch nicht sicher")}</option></select></label>
    </div>
    <label className="block text-sm font-semibold text-[#1e3a8a]">{label("Tell us a little about your product and the challenge", "Erzählen Sie uns von Ihrem Produkt und der Herausforderung")}<textarea name="message" required rows={5} className={field} placeholder={label("What are you building? What feels risky or takes too long today?", "Was entwickeln Sie? Wo sehen Sie Risiken oder Verzögerungen?")} /></label>
    <p id="qa-form-privacy" className="text-xs leading-5 text-[#475569]">{label("Please leave out credentials, payment details and other sensitive data. We use your details to respond to this enquiry. ", "Bitte senden Sie keine Zugangsdaten, Zahlungsdetails oder anderen sensiblen Daten. Wir verwenden Ihre Angaben zur Beantwortung Ihrer Anfrage. ")}<a href="/privacy" className="font-semibold text-[#2563eb] underline">{label("Privacy notice", "Datenschutzerklärung")}</a>.</p>
    <button type="submit" disabled={status === "sending"} className="min-h-12 rounded-full bg-[#2563eb] px-6 font-semibold text-white hover:bg-[#0f172a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] disabled:opacity-60">{status === "sending" ? label("Sending…", "Wird gesendet…") : label("Send your enquiry", "Anfrage senden")}</button>
    <div aria-live="polite" aria-atomic="true">{status === "success" && <p role="status" className="text-sm font-medium text-[#2563eb]">{label("Thank you. Your message has been sent. We will reply by email.", "Vielen Dank. Ihre Nachricht wurde gesendet. Wir antworten per E-Mail.")}</p>}{status === "error" && <p role="alert" className="text-sm font-medium text-[#9b3434]">{label("We could not send your message. Please try again or email baalamurugan.sc@thedigitalmove.com.", "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an baalamurugan.sc@thedigitalmove.com.")}</p>}</div>
  </form>;
}
