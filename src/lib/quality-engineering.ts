export type QualityLocale = "en" | "de";

export type QualityService = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  problems: string[];
  capabilities: string[];
  methodology: string[];
  benefits: string[];
  technologies: string[];
  faqs: Array<{ question: string; answer: string }>;
};

const services: Record<QualityLocale, QualityService[]> = {
  en: [
    {
      slug: "managed-qa-outsourcing",
      name: "Managed QA Outsourcing",
      headline: "Own the complete QA lifecycle without building a QA department overnight.",
      summary: "A managed quality engineering service for product teams that need strategy, execution, reporting and release confidence under one accountable engagement.",
      problems: ["Testing depends on heroics before every release.", "Regression work is difficult to plan or report.", "Engineering leaders need QA ownership without adding permanent headcount."],
      capabilities: ["QA strategy and planning", "Test design and execution", "Defect and regression management", "Release readiness assessment", "Quality reporting", "QA leadership and team management"],
      methodology: ["Understand product risk, release cadence and existing quality controls.", "Create a risk-based test plan and working agreements.", "Execute, report, learn and improve continuously across releases."],
      benefits: ["Clearer ownership of quality", "More predictable release conversations", "A practical improvement backlog grounded in product risk"],
      technologies: ["Playwright", "Selenium", "Appium", "Postman", "REST Assured", "Jenkins", "GitHub Actions", "GitLab CI"],
      faqs: [{ question: "Do you replace our engineering team?", answer: "No. The service is designed to work with your product and engineering teams, taking responsibility for agreed QA activities while keeping quality decisions collaborative." }, { question: "Can this start with an existing test process?", answer: "Yes. We can assess and improve an existing process or establish a lightweight QA lifecycle where one does not yet exist." }],
    },
    {
      slug: "web-application-testing",
      name: "Web Application Testing",
      headline: "Validate the web journeys your customers and teams rely on.",
      summary: "Functional, exploratory and automated testing for web products across browsers, devices and critical customer journeys.",
      problems: ["Important workflows break between browsers or responsive layouts.", "Regression checks are slow or inconsistent.", "Teams lack evidence that the most valuable journeys work before release."],
      capabilities: ["Functional and exploratory testing", "End-to-end testing", "Cross-browser testing", "Responsive web testing", "Regression automation", "Critical customer journey validation"],
      methodology: ["Map business-critical journeys and risk areas.", "Combine focused exploratory sessions with repeatable automated checks.", "Report defects with reproducible evidence and release impact."],
      benefits: ["Better visibility into customer journey risk", "Repeatable regression feedback", "More consistent browser and responsive coverage"],
      technologies: ["Playwright", "Selenium", "BrowserStack", "JavaScript", "Java", "Allure"],
      faqs: [{ question: "Can you test an existing production web application?", answer: "Yes. We can begin with a controlled baseline and prioritize tests around the workflows that matter most to your customers and operations." }],
    },
    {
      slug: "api-backend-testing",
      name: "API and Backend Testing",
      headline: "Find integration and service risks before they reach the interface.",
      summary: "API, microservices and backend validation for teams that need confidence in contracts, data flows and failure behaviour.",
      problems: ["Backend defects are discovered late through UI tests.", "Service contracts and error scenarios are not documented through tests.", "Data and event-driven workflows are hard to validate consistently."],
      capabilities: ["REST API testing", "Integration and microservices testing", "Database validation", "API schema validation", "Event-driven workflow testing", "Error handling and failure scenarios"],
      methodology: ["Map service boundaries, contracts and data dependencies.", "Test happy paths, validation rules, failure modes and integration behaviour.", "Connect API checks to delivery pipelines and actionable reporting."],
      benefits: ["Earlier feedback on service changes", "More explicit API contracts", "Better evidence for integration and failure scenarios"],
      technologies: ["REST Assured", "Postman", "Java", "JavaScript", "SQL", "Docker", "ReportPortal"],
      faqs: [{ question: "Do you test databases directly?", answer: "Where appropriate, we validate data states and persistence using SQL and application-level checks, based on the agreed environment and access model." }],
    },
    {
      slug: "mobile-application-testing",
      name: "Mobile Application Testing",
      headline: "Make native, hybrid and mobile web experiences dependable in the real world.",
      summary: "Mobile testing for iOS and Android across devices, networks, application lifecycles and WebViews.",
      problems: ["Device and operating-system differences create release surprises.", "Network changes and interrupted sessions are not covered.", "Mobile automation is difficult to maintain as the product changes."],
      capabilities: ["Native Android and iOS testing", "Hybrid applications and WebViews", "Device compatibility", "Mobile network scenarios", "Application lifecycle testing", "Mobile test automation"],
      methodology: ["Prioritize device, OS and journey coverage using product usage and risk.", "Combine hands-on exploratory testing with maintainable automation.", "Review release candidates across lifecycle and connectivity scenarios."],
      benefits: ["More representative mobile coverage", "Earlier visibility into device-specific risk", "A clearer path from manual checks to automation"],
      technologies: ["Appium", "Java", "JavaScript", "BrowserStack", "Postman", "Allure"],
      faqs: [{ question: "Do you need access to every physical device?", answer: "Not always. We can combine a risk-based physical-device strategy with a device cloud such as BrowserStack where that is appropriate." }],
    },
    {
      slug: "performance-load-stress-testing",
      name: "Performance Engineering",
      headline: "Understand how your product behaves under meaningful demand.",
      summary: "Load, stress, spike, endurance and scalability testing with analysis that connects technical behaviour to user and business risk.",
      problems: ["Performance concerns appear only after launch.", "Teams do not know the system's practical capacity or bottlenecks.", "Performance tests produce numbers without clear recommendations."],
      capabilities: ["Load, stress and spike testing", "Endurance and soak testing", "Scalability testing", "API performance testing", "Bottleneck analysis", "Performance reporting and recommendations"],
      methodology: ["Define realistic workloads, service-level expectations and success criteria.", "Run controlled tests and correlate results with infrastructure and application signals.", "Translate findings into prioritized engineering recommendations."],
      benefits: ["A clearer performance baseline", "Earlier identification of bottlenecks", "Evidence for capacity and optimization decisions"],
      technologies: ["Apache JMeter", "Grafana", "SQL", "Docker", "Kubernetes", "CI/CD pipelines"],
      faqs: [{ question: "Can you test a live production system?", answer: "Performance testing should normally use a controlled environment. If production validation is considered, it requires explicit safeguards, monitoring and customer approval." }],
    },
    {
      slug: "ai-powered-test-automation",
      name: "AI-Powered Quality Engineering",
      headline: "Use AI to accelerate quality work while experienced engineers stay accountable.",
      summary: "AI-assisted requirement analysis, scenario generation, automation support and defect analysis with human validation at every critical decision point.",
      problems: ["Requirements are ambiguous or difficult to turn into coverage.", "Automation backlog grows faster than the team can maintain it.", "Failure triage and regression selection consume too much engineering time."],
      capabilities: ["AI-assisted requirement analysis", "Test scenario and case generation", "Automation script generation", "AI-assisted exploratory testing", "Coverage gap identification", "Failure classification and defect analysis assistance", "Regression optimisation", "Intelligent quality reporting"],
      methodology: ["Use AI to structure inputs and propose candidates.", "Have experienced engineers review, adapt and approve test intent and risk decisions.", "Execute in controlled environments and feed validated learning into reporting and planning."],
      benefits: ["Faster preparation of candidate coverage", "More focused human review", "A disciplined path to AI-assisted QA"],
      technologies: ["Playwright", "Selenium", "Appium", "AI agents", "MCP-based workflows", "Allure", "ReportPortal"],
      faqs: [{ question: "Do you use proprietary AI technology?", answer: "No proprietary AI platform is being claimed. The approach uses suitable AI-assisted workflows and existing engineering tools, with human validation for critical quality decisions." }],
    },
    {
      slug: "ci-cd-continuous-testing",
      name: "CI/CD and Continuous Testing",
      headline: "Turn testing into useful delivery feedback instead of a release bottleneck.",
      summary: "Pipeline-integrated testing, reporting and quality gates for teams improving delivery confidence and feedback speed.",
      problems: ["Tests run too late or only on a developer's machine.", "Pipeline failures are difficult to interpret.", "Quality gates are either missing or disconnected from product risk."],
      capabilities: ["Pipeline test integration", "Environment and test data planning", "Parallel and targeted regression", "Quality gates", "Failure reporting", "Continuous improvement of feedback loops"],
      methodology: ["Assess current pipeline stages, test suites and failure patterns.", "Introduce the smallest useful automated feedback loop.", "Expand coverage and reporting as reliability improves."],
      benefits: ["Earlier feedback on changes", "More actionable pipeline results", "A maintainable path toward continuous testing"],
      technologies: ["Jenkins", "GitHub Actions", "GitLab CI", "Docker", "Kubernetes", "Playwright", "Selenium"],
      faqs: [{ question: "Can you work with our existing CI provider?", answer: "Yes. The approach is designed around the tools and environments already used by the product team wherever practical." }],
    },
    {
      slug: "payment-fintech-testing",
      name: "Payment and Fintech Testing",
      headline: "Test financially sensitive journeys with discipline and traceability.",
      summary: "Risk-based quality engineering for payments and fintech products, including transaction flows, integrations, failure paths and reconciliation-sensitive behaviour.",
      problems: ["Payment failures have outsized customer and operational impact.", "Edge cases across authorization, retries and errors are difficult to exercise.", "Release evidence must be clear without exposing sensitive data."],
      capabilities: ["Payment journey testing", "API and integration validation", "Negative and failure-path testing", "Transaction state validation", "Reconciliation-sensitive checks", "Secure test-data practices"],
      methodology: ["Map transaction states, dependencies and operational risks.", "Use controlled, non-production data and explicit test boundaries.", "Report evidence with a focus on customer, financial and release impact."],
      benefits: ["Better visibility into payment-flow risk", "More disciplined failure-path coverage", "Clearer release evidence for sensitive workflows"],
      technologies: ["REST Assured", "Postman", "Java", "SQL", "JMeter", "CI/CD", "Docker"],
      faqs: [{ question: "Do you need access to real payment data?", answer: "No. Testing should use controlled, masked or synthetic data appropriate to the environment and agreed security requirements." }],
    },
    {
      slug: "qa-consulting-transformation",
      name: "QA Consulting and Transformation",
      headline: "Create a quality operating model that fits your product and team.",
      summary: "Practical QA consulting for organisations establishing, modernising or outsourcing their quality engineering function.",
      problems: ["There is no shared definition of quality or release readiness.", "Testing processes have grown organically and are difficult to scale.", "Leaders need a pragmatic roadmap rather than a large transformation programme."],
      capabilities: ["QA maturity assessment", "Quality strategy", "Operating model design", "Test architecture", "Automation roadmap", "Metrics and reporting", "Coaching and QA leadership"],
      methodology: ["Assess people, process, product risk and technology.", "Define target-state principles and a sequenced roadmap.", "Pilot the highest-value changes and measure learning before scaling."],
      benefits: ["A shared quality language", "Prioritized improvement work", "A realistic roadmap aligned with delivery capacity"],
      technologies: ["Playwright", "Selenium", "Appium", "REST Assured", "JMeter", "CI/CD", "Allure", "Grafana"],
      faqs: [{ question: "Is this only for organisations with a QA team?", answer: "No. It is also suitable for teams without an established QA department that need a clear starting point." }],
    },
  ],
  de: [],
};

services.de = services.en.map((service) => ({
  ...service,
  name: {
    "Managed QA Outsourcing": "Managed QA-Outsourcing",
    "Web Application Testing": "Testing von Webanwendungen",
    "API and Backend Testing": "API- und Backend-Testing",
    "Mobile Application Testing": "Testing mobiler Anwendungen",
    "Performance Engineering": "Performance Engineering",
    "AI-Powered Quality Engineering": "KI-gestütztes Quality Engineering",
    "CI/CD and Continuous Testing": "CI/CD und Continuous Testing",
    "Payment and Fintech Testing": "Payment- und Fintech-Testing",
    "QA Consulting and Transformation": "QA-Beratung und Transformation",
  }[service.name] ?? service.name,
  headline: `Quality Engineering für ${service.name.toLowerCase()} – klar strukturiert und menschlich validiert.`,
  summary: `Wir unterstützen deutsche und europäische Produktteams bei ${service.name.toLowerCase()} mit einem pragmatischen, risikobasierten Vorgehen.`,
  problems: service.problems.map((item) => `Viele Teams erleben: ${item}`),
  capabilities: service.capabilities,
  methodology: ["Wir verstehen Produkt, Risiken und vorhandene Qualitätsprozesse.", "Wir definieren einen realistischen, risikobasierten Prüfplan.", "Wir liefern nachvollziehbares Feedback und verbessern den Prozess kontinuierlich."],
  benefits: service.benefits,
  technologies: service.technologies,
  faqs: service.faqs.map((faq) => ({ question: faq.question, answer: "Wir besprechen den passenden Umfang und die Rahmenbedingungen transparent in einem unverbindlichen Erstgespräch." })),
}));

export function getQualityServices(locale: QualityLocale): QualityService[] {
  return services[locale];
}

export function getQualityService(locale: QualityLocale, slug: string): QualityService | undefined {
  return getQualityServices(locale).find((service) => service.slug === slug);
}

export const qualitySlugs = services.en.map((service) => service.slug);

export const qualityTechnologies = [
  "Playwright", "Selenium", "Appium", "Java", "JavaScript", "REST Assured", "Postman", "Apache JMeter", "SQL", "Jenkins", "GitHub Actions", "GitLab CI", "Docker", "Kubernetes", "BrowserStack", "Allure", "ReportPortal", "Grafana", "AI agents", "MCP-based workflows",
];
