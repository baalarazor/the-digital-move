import { evidence, industries, services } from "@/lib/quality-expansion-data";
import type { QaEntry } from "@/lib/quality-expansion";

export const serviceGroups = [
  { title: "Software Testing", description: "Find the risks in critical journeys and build dependable release evidence.", slugs: ["web-application-testing", "mobile-application-testing", "manual-testing", "test-automation", "api-testing", "performance-testing", "accessibility-testing", "security-testing", "regression-testing", "continuous-testing"] },
  { title: "AI-native QA", description: "Evaluate AI behavior and use supervised agents where they make QA work more useful.", slugs: ["ai-application-testing", "llm-evaluation", "agentic-qa", "ai-agent-testing", "ai-generated-app-testing"] },
  { title: "QA Consulting & Outsourcing", description: "Get focused quality direction or agreed delivery capacity alongside your team.", slugs: ["qa-consulting", "fractional-qa-lead", "qa-outsourcing"] },
] as const;

const industryServices: Record<string, string[]> = {
  "fintech-payments": ["api-testing", "regression-testing", "security-testing"],
  "ecommerce-retail": ["web-application-testing", "performance-testing", "regression-testing"],
  "shopify-integrations": ["api-testing", "web-application-testing", "test-automation"],
  "saas-enterprise": ["api-testing", "test-automation", "qa-consulting"],
  "ai-generative-ai": ["ai-application-testing", "llm-evaluation", "ai-agent-testing"],
  proptech: ["web-application-testing", "mobile-application-testing", "regression-testing"],
  "digital-health": ["accessibility-testing", "api-testing", "qa-consulting"],
  "data-analytics": ["api-testing", "ai-application-testing", "manual-testing"],
};

const experienceServices: Record<string, string[]> = {
  "checkout-automation-scale": ["test-automation", "api-testing"],
  "regression-cycle-improvement": ["regression-testing", "continuous-testing"],
  "cross-platform-checkout": ["mobile-application-testing", "web-application-testing"],
  "ai-assisted-test-discovery": ["agentic-qa", "ai-application-testing"],
};

const experienceIndustries: Record<string, string[]> = {
  "checkout-automation-scale": ["fintech-payments", "ecommerce-retail"],
  "regression-cycle-improvement": ["fintech-payments", "saas-enterprise"],
  "cross-platform-checkout": ["fintech-payments", "shopify-integrations"],
  "ai-assisted-test-discovery": ["ai-generative-ai", "saas-enterprise"],
};

const adjacentIndustries: Record<string, string[]> = {
  "fintech-payments": ["ecommerce-retail", "shopify-integrations"],
  "ecommerce-retail": ["shopify-integrations", "fintech-payments"],
  "shopify-integrations": ["ecommerce-retail", "fintech-payments"],
  "saas-enterprise": ["data-analytics", "ai-generative-ai"],
  "ai-generative-ai": ["saas-enterprise", "data-analytics"],
  proptech: ["ecommerce-retail", "saas-enterprise"],
  "digital-health": ["saas-enterprise", "data-analytics"],
  "data-analytics": ["saas-enterprise", "ai-generative-ai"],
};

function pick(entries: QaEntry[], slugs: string[]): QaEntry[] {
  return slugs.flatMap((slug) => entries.find((entry) => entry.slug === slug) ?? []);
}

export function relatedQaEntries(entry: QaEntry, section: string) {
  if (section === "industries") {
    return { services: pick(services, industryServices[entry.slug] ?? []), industries: pick(industries, adjacentIndustries[entry.slug] ?? []) };
  }
  if (section === "case-studies") {
    return { services: pick(services, experienceServices[entry.slug] ?? []), industries: pick(industries, experienceIndustries[entry.slug] ?? []) };
  }
  const group = serviceGroups.find((item) => (item.slugs as readonly string[]).includes(entry.slug));
  const matchingIndustries = industries.filter((industry) => industryServices[industry.slug]?.includes(entry.slug)).slice(0, 3);
  const fallbackIndustries = group?.title === "AI-native QA" ? ["ai-generative-ai", "saas-enterprise"] : group?.title === "QA Consulting & Outsourcing" ? ["saas-enterprise", "fintech-payments"] : ["ecommerce-retail", "fintech-payments"];
  return { services: pick(services, (group?.slugs ?? []).filter((slug) => slug !== entry.slug).slice(0, 2)), industries: matchingIndustries.length ? matchingIndustries : pick(industries, fallbackIndustries) };
}

export function allQaInterests(): string[] {
  return [...services.map((item) => item.name), ...["Focused QA Assessment", "Project-based Testing", "Automation & Framework Setup", "Fractional QA Lead", "Dedicated QA Support", "AI Quality Evaluation"]];
}

const germanServiceLabels: Record<string, string> = {
  "web-application-testing": "Testing von Webanwendungen",
  "mobile-application-testing": "Testing mobiler Anwendungen",
  "manual-testing": "Manuelles und exploratives Testing",
  "test-automation": "Testautomatisierung und Playwright-Beratung",
  "api-testing": "API-, Contract- und Microservices-Testing",
  "performance-testing": "Performance-Testing für Anwendungen und APIs",
  "accessibility-testing": "Barrierefreiheitsprüfung für Webanwendungen",
  "security-testing": "Sicherheitsbezogene QA-Prüfungen",
  "regression-testing": "Regressions- und Release-Testing",
  "continuous-testing": "CI/CD und kontinuierliches Testing",
  "ai-application-testing": "Testing von KI-Anwendungen",
  "llm-evaluation": "LLM-Evaluation und Modellregression",
  "agentic-qa": "KI-gestützte QA mit beaufsichtigten Agenten",
  "ai-agent-testing": "Testing von KI-Agenten",
  "ai-generated-app-testing": "Testing von KI-generierten Anwendungen",
  "qa-consulting": "QA-Strategie und Beratung",
  "fractional-qa-lead": "Interim-QA-Leitung",
  "qa-outsourcing": "Dedizierte QA-Unterstützung",
};

const germanEngagementLabels: Record<string, string> = {
  "Focused QA Assessment": "Fokussierte QA-Analyse",
  "Project-based Testing": "Projektbasiertes Testing",
  "Automation & Framework Setup": "Aufbau von Automatisierung und Framework",
  "Fractional QA Lead": "Interim-QA-Leitung",
  "Dedicated QA Support": "Dedizierte QA-Unterstützung",
  "AI Quality Evaluation": "KI-Qualitätsbewertung",
};

export function qaInterestLabel(value: string, locale: "en" | "de"): string {
  if (locale === "en") return value;
  const service = services.find((item) => item.name === value);
  return service ? germanServiceLabels[service.slug] : germanEngagementLabels[value] ?? value;
}

export { evidence, industries, services };
