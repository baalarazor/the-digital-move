const credentials = [
  { title: "ISTQB Certified Tester Foundation Level", date: "July 2025", href: "/certifications/istqb-foundation-level.pdf" },
  { title: "ISTQB Certified Tester Advanced Level – Test Automation Engineer", date: "August 2025", href: "/certifications/istqb-advanced-test-automation-engineer.pdf" },
];

const technologies = ["Java", "Selenium", "Appium", "REST Assured", "WebdriverIO", "CI/CD", "Playwright"];

export function QaCredentials({ locale = "en" }: { locale?: "en" | "de" }) {
  const isDe = locale === "de";
  return (
    <section className="border-t border-slate-200 py-16" aria-labelledby="qa-credentials-title">
      <p className="text-sm font-bold uppercase tracking-widest text-blue-700">{isDe ? "Qualifikationen und Werkzeuge" : "Credentials and tools"}</p>
      <h2 id="qa-credentials-title" className="mt-3 max-w-3xl text-3xl font-semibold text-slate-950 sm:text-4xl">{isDe ? "Erfahrung, die sich belegen lässt." : "Experience you can check."}</h2>
      <p className="mt-4 max-w-3xl leading-7 text-slate-600">{isDe ? "Baala Murugans Zertifikate und Werkzeuge aus seiner beruflichen QA-Arbeit." : "Baala Murugan’s certifications and tools used in his professional QA work."}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {credentials.map((credential) => <a key={credential.href} href={credential.href} target="_blank" rel="noreferrer" className="rounded-2xl border border-blue-100 bg-blue-50 p-6 hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-blue-700"><span className="text-xs font-bold uppercase tracking-wider text-blue-700">Indian Testing Board · ISTQB</span><h3 className="mt-3 text-xl font-semibold text-slate-950">{credential.title}</h3><p className="mt-2 text-sm text-slate-600">{credential.date}</p><span className="mt-5 inline-block font-semibold text-blue-700 underline underline-offset-4">{isDe ? "Zertifikat ansehen ↗" : "View certificate ↗"}</span></a>)}
      </div>
      <h3 className="mt-9 text-xl font-semibold text-slate-950">{isDe ? "Technische Erfahrung" : "Technical experience"}</h3>
      <div className="mt-4 flex flex-wrap gap-2">{technologies.map((item) => <span key={item} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">{item}</span>)}</div>
      <p className="mt-4 text-sm text-slate-600">{isDe ? "Weitere berufliche Angaben: " : "More about this professional background: "}<a href="https://www.linkedin.com/in/baala-murugan/" target="_blank" rel="noreferrer" className="font-semibold text-blue-700 underline underline-offset-4">LinkedIn</a> · <a href="https://github.com/baalarazor" target="_blank" rel="noreferrer" className="font-semibold text-blue-700 underline underline-offset-4">GitHub</a></p>
    </section>
  );
}
