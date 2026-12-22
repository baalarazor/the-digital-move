import type { QaEntry } from "./quality-expansion";

export const services: QaEntry[] = [
  {
    "slug": "web-application-testing",
    "name": "Web Application Testing Services",
    "headline": "Create reliable web experiences across browsers and devices.",
    "intro": "Validate customer journeys, responsive behavior and access boundaries before defects undermine a release. Our testing priorities follow real user flows and the systems behind them.",
    "risks": [
      "Login/session failures",
      "checkout or form errors",
      "browser/device incompatibility."
    ],
    "coverage": [
      "Cross-browser compatibility",
      "Responsive layouts",
      "Authentication and roles",
      "Forms, navigation and revenue journeys",
      "Recovery from network or service errors."
    ],
    "deliverables": "Browser/device matrix, risk-based scenarios, reproducible defect reports with screenshots/traces, retest summary and remaining risks.",
    "approach": "Agree target browsers and personas → exercise end-to-end flows and edge states → verify agreed fixes.",
    "limitation": "",
    "faqs": [
      {
        "question": "Which browsers do you cover?",
        "answer": "Agree a matrix based on customer usage and target platforms."
      },
      {
        "question": "Can you test an existing production website?",
        "answer": "Only within authorized scope, with safe accounts and approved actions; staging is preferred."
      }
    ]
  },
  {
    "slug": "mobile-application-testing",
    "name": "Mobile App Testing for Android & iOS",
    "headline": "Test mobile experiences beyond the happy path.",
    "intro": "Assess native, hybrid and embedded mobile journeys across agreed device and OS combinations, including connectivity changes and lifecycle interruptions.",
    "risks": [
      "OS/device variability",
      "background-resume loss",
      "inconsistent SDK or WebView behavior."
    ],
    "coverage": [
      "Installation and upgrades",
      "Android/iOS device matrix",
      "Permissions and notifications",
      "Network transitions",
      "App lifecycle, gestures and checkout/SDK integration."
    ],
    "deliverables": "Device/OS coverage map, reproduction evidence, lifecycle observations and regression recommendations.",
    "approach": "Select devices from usage data → validate critical tasks and adverse conditions → document device-specific findings.",
    "limitation": "",
    "faqs": [
      {
        "question": "Real devices or emulators?",
        "answer": "Mix both where available; agree real-device coverage and device-cloud cost."
      },
      {
        "question": "Can you test WebViews and SDK checkout?",
        "answer": "Yes, within agreed supported platforms and test builds."
      }
    ]
  },
  {
    "slug": "manual-testing",
    "name": "Manual and Exploratory Software Testing",
    "headline": "Discover product risks that scripted checks miss.",
    "intro": "Structured exploration helps uncover unexpected interactions and edge cases that are difficult to anticipate in an automation suite. Findings are tied to the way people use your product.",
    "risks": [
      "Ambiguous requirements",
      "unusual user sequences",
      "unreproducible bug reports."
    ],
    "coverage": [
      "Exploratory charters",
      "Functional acceptance",
      "Negative scenarios and error messaging",
      "Permissions and usability observations",
      "Release smoke checks."
    ],
    "deliverables": "Session notes/charters, prioritized reproducible issues, affected flow and environment, retest evidence.",
    "approach": "Identify priority flows → use time-boxed charters → document observed behavior and impact.",
    "limitation": "",
    "faqs": [
      {
        "question": "Do we need written test cases?",
        "answer": "No, product access and clarity on important workflows are enough to begin scoping."
      },
      {
        "question": "Does manual testing replace automation?",
        "answer": "No; use exploration for discovery and automation for stable repeatable checks."
      }
    ]
  },
  {
    "slug": "test-automation",
    "name": "Test Automation & Playwright Consulting",
    "headline": "Spend less time repeating tests, more time improving your product.",
    "intro": "Design and improve reliable automation frameworks that are readable, appropriate to the test layer and integrated with your engineering workflow.",
    "risks": [
      "Flaky checks",
      "slow regression",
      "brittle selectors",
      "unmaintainable test suites."
    ],
    "coverage": [
      "Playwright/Selenium/Cypress/WebdriverIO for web",
      "Appium mobile automation",
      "API-level checks",
      "Isolated test data and fixtures",
      "Parallel execution, CI reporting and flaky-test diagnosis."
    ],
    "deliverables": "Agreed automated suite and source, architecture notes, execution instructions, coverage map, pipeline integration or plan, maintenance guidance.",
    "approach": "Audit current suite → select stable risk-based scenarios → implement reviewable code → observe reliability and hand off.",
    "limitation": "",
    "faqs": [
      {
        "question": "Will you replace our framework?",
        "answer": "Only if the assessment supports it; improvement may be more valuable than migration."
      },
      {
        "question": "Can you help with CI integration?",
        "answer": "Yes, configure agreed checks and failure evidence in authorized pipelines."
      }
    ]
  },
  {
    "slug": "api-testing",
    "name": "API, Contract & Microservices Testing",
    "headline": "Verify the behavior behind every customer journey.",
    "intro": "Evaluate service interfaces, contracts and system interactions, from request validation to asynchronous workflows. Test failure and retry paths, not just successful responses.",
    "risks": [
      "Contract drift",
      "duplicate events",
      "incorrect authorization",
      "inconsistent state."
    ],
    "coverage": [
      "REST and schema/contract checks",
      "Auth and role permissions",
      "Error/status handling",
      "Idempotency, retries and webhooks",
      "Kafka/RabbitMQ workflows when applicable",
      "Redis cache behavior where relevant."
    ],
    "deliverables": "API scenario collection or automated checks, interface risk matrix, integration defect evidence, test-data and environment notes.",
    "approach": "Map service boundaries → exercise positive, negative and asynchronous transitions → validate expected persistence and outcomes.",
    "limitation": "",
    "faqs": [
      {
        "question": "Can you test event-driven systems?",
        "answer": "Yes, with access to authorized test environments and observability appropriate to the workflow."
      },
      {
        "question": "Do you need source code?",
        "answer": "API contracts, test credentials and environment access may suffice; source helps architecture analysis."
      }
    ]
  },
  {
    "slug": "performance-testing",
    "name": "Application & API Performance Testing",
    "headline": "Understand where your application slows down under load.",
    "intro": "Evaluate responsiveness and stability under agreed workloads, then identify the scenarios and bottlenecks most relevant to your users.",
    "risks": [
      "Slow responses",
      "resource saturation",
      "capacity surprises at peak usage."
    ],
    "coverage": [
      "Baseline and load profiles",
      "API latency and throughput",
      "Stress/endurance testing where approved",
      "Thresholds and resource metrics",
      "Repeatable k6/JMeter scenarios."
    ],
    "deliverables": "Workload assumptions, scripts, metric report with percentiles, bottleneck observations and next-step recommendations.",
    "approach": "Agree workload, limits and safe environment → establish baseline → execute bounded runs → compare and report.",
    "limitation": "",
    "faqs": [
      {
        "question": "Can you stress-test production?",
        "answer": "Only with explicit written authorization, limits, monitoring and rollback arrangements; isolated environments are preferred."
      },
      {
        "question": "Does one successful load test prove capacity?",
        "answer": "No; results apply to the stated workload, environment and measurements."
      }
    ]
  },
  {
    "slug": "accessibility-testing",
    "name": "Web Accessibility Testing & QA",
    "headline": "Make important digital journeys accessible to more people.",
    "intro": "Review agreed flows for practical accessibility barriers using automated checks and manual interaction assessment. Specialist assistive-technology audits can be scoped when needed.",
    "risks": [
      "Keyboard traps",
      "missing accessible labels",
      "poor contrast",
      "unclear error feedback."
    ],
    "coverage": [
      "Keyboard navigation and focus",
      "Semantics and labels",
      "Contrast and text scaling",
      "Forms, errors and interaction states",
      "Agreed WCAG-oriented checks."
    ],
    "deliverables": "Findings linked to applicable criteria where supported, reproduction instructions, priority and remediation guidance.",
    "approach": "Select representative journeys → automated and manual checks → validate agreed improvements.",
    "limitation": "Accessibility reviews cover agreed user journeys and available assistive technologies. Formal WCAG certification and legal compliance opinions are outside this service.",
    "faqs": [
      {
        "question": "Does this certify WCAG or legal compliance?",
        "answer": "No. It is an agreed testing assessment, not certification or legal advice."
      },
      {
        "question": "Can you review screen-reader workflows?",
        "answer": "Agree supported platforms and specialist input as needed."
      }
    ]
  },
  {
    "slug": "security-testing",
    "name": "Application Security QA & Risk Checks",
    "headline": "Check sensitive workflows and access boundaries before release.",
    "intro": "Assess application-level security-related behavior within an explicitly authorized test scope. Identify validation and permission gaps without positioning a standard QA engagement as a penetration test.",
    "risks": [
      "Role boundary mistakes",
      "unintended data exposure",
      "unsafe input or sessions."
    ],
    "coverage": [
      "Authorized role/permission checks",
      "Session behavior",
      "Input handling",
      "Sensitive-data exposure review",
      "Dependency finding triage only where agreed."
    ],
    "deliverables": "Authorized scope, reproducible risk observations, severity rationale and remediation/retest notes.",
    "approach": "Obtain permission and boundaries → use safe test data and agreed scenarios → report findings privately.",
    "limitation": "Testing is limited to agreed application behavior and authorized environments. Penetration testing and formal security certification require a separate specialist engagement.",
    "faqs": [
      {
        "question": "Is this a penetration test?",
        "answer": "No. Specialized security assessments require separate qualified scope and authorization."
      },
      {
        "question": "Can you test sensitive data?",
        "answer": "Prefer synthetic or redacted data and agreed access controls."
      }
    ]
  },
  {
    "slug": "regression-testing",
    "name": "Regression & Release Testing Services",
    "headline": "Make release validation predictable instead of repetitive.",
    "intro": "Prioritize changes and high-impact flows, combine automated checks with targeted exploration, and provide evidence to support informed release decisions.",
    "risks": [
      "Unclear release gates",
      "excessive repetitive checks",
      "untested changes."
    ],
    "coverage": [
      "Smoke and critical path suites",
      "Change-impact testing",
      "Cross-platform regression",
      "Test selection and flaky test review",
      "Release risk reporting."
    ],
    "deliverables": "Prioritized regression pack, run evidence, verified failures, limitations and recommendations.",
    "approach": "Understand release delta → select relevant checks → run/retest → share unresolved risks.",
    "limitation": "",
    "faqs": [
      {
        "question": "Can you guarantee no defects?",
        "answer": "No; testing reduces uncertainty and documents remaining risk."
      },
      {
        "question": "Can you help shorten regression time?",
        "answer": "Yes, by measuring execution, removing low-value duplication and improving test layers and parallelism."
      }
    ]
  },
  {
    "slug": "ai-application-testing",
    "name": "AI Application & Generative AI Testing",
    "headline": "Test AI features for the behavior your users actually depend on.",
    "intro": "Evaluate AI-enabled products using business-defined expectations, representative inputs and human review. A successful response is not enough if the content is wrong, misleading or unsuitable.",
    "risks": [
      "Incorrect or ungrounded output",
      "unstable formatting",
      "poor fallback behavior",
      "unacceptable responses."
    ],
    "coverage": [
      "Chatbots, copilots and summarization",
      "Grounding and task completion",
      "Structured output constraints",
      "Safety and privacy-related behavior within scope",
      "Latency/cost observations where measurable."
    ],
    "deliverables": "Evaluation scenarios, rubric, representative dataset if agreed, run evidence, failure taxonomy and recommendations.",
    "approach": "Define product expectations → assemble representative and adversarial scenarios within scope → evaluate multiple outputs → review failures.",
    "limitation": "",
    "faqs": [
      {
        "question": "How do you handle non-deterministic answers?",
        "answer": "Evaluate properties and rubrics rather than relying solely on exact-string comparison; repeat runs where useful."
      },
      {
        "question": "Do you test our model or our application?",
        "answer": "Agree scope; we can focus on the product layer and model-dependent journeys."
      }
    ]
  },
  {
    "slug": "llm-evaluation",
    "name": "LLM Evaluation and Model Regression",
    "headline": "Measure whether changes to models and prompts improve real outcomes.",
    "intro": "Establish repeatable evaluation cases for the responses that matter to your application, compare model or prompt revisions, and make evaluation limits visible.",
    "risks": [
      "Prompt changes degrade behavior",
      "provider upgrades cause drift",
      "inconsistent evaluator decisions."
    ],
    "coverage": [
      "Groundedness and factual relevance",
      "Format adherence and task success",
      "Human-defined scoring rubrics",
      "Model/prompt comparison",
      "Dataset slices and latency/cost measures if available."
    ],
    "deliverables": "Versioned evaluation specification and cases, baseline/comparison report, reviewed failure examples, limitations and next steps.",
    "approach": "Establish rubric and representative dataset → run baseline and candidate configurations → review disagreement and report distributions.",
    "limitation": "Evaluation findings describe the agreed prompts, criteria and sample data. They are not a model safety certification or a universal benchmark.",
    "faqs": [
      {
        "question": "Can you guarantee responses will always be accurate?",
        "answer": "No; evaluation measures behavior on defined cases, settings and runs."
      },
      {
        "question": "Do we need labeled data?",
        "answer": "Representative examples and criteria are essential; labeling can be part of the agreed scope."
      }
    ]
  },
  {
    "slug": "agentic-qa",
    "name": "Agentic QA & AI-Assisted Software Testing",
    "headline": "Turn AI-assisted discovery into evidence your engineers can trust.",
    "intro": "Explore a supervised workflow for identifying product risks, proposing scenarios and executing approved checks. AI assists with repeatable work; engineers review scope, meaningful assertions and defect evidence.",
    "risks": [
      "Unreviewed generated tests",
      "false positives",
      "expensive duplicate checks",
      "uncontrolled agent actions."
    ],
    "coverage": [
      "Feature discovery from agreed product and repository context",
      "Risk-based test suggestions",
      "Controlled browser/API execution",
      "Evidence capture and deduplication",
      "Human verification and handover."
    ],
    "deliverables": "Agreed discovery map, reviewed scenarios, permitted execution evidence, reproducible confirmed findings, limitations and follow-up.",
    "approach": "Understand product context → discover features and dependencies → identify prioritized test scenarios → run permitted checks in staging → independently verify findings → report evidence and gaps.",
    "limitation": "This is a supervised pilot scoped around your product and approved test environment. Any wider rollout depends on the pilot findings and agreed safeguards.",
    "faqs": [
      {
        "question": "Will agents replace QA engineers?",
        "answer": "No. Human review, product context and permissions guide testing."
      },
      {
        "question": "Is the agent service fully autonomous?",
        "answer": "No; pilots are scoped and supervised, with safe environments and explicit action boundaries."
      }
    ]
  },
  {
    "slug": "ai-agent-testing",
    "name": "AI Agent Testing & Workflow Evaluation",
    "headline": "Verify agents that take actions, not just generate text.",
    "intro": "Assess tasks in which models use tools, maintain state or interact with systems. Focus on the intended result, permission boundaries, recovery and traceability.",
    "risks": [
      "Wrong tool or arguments",
      "unauthorized side effects",
      "lost state",
      "unreliable multi-step outcomes."
    ],
    "coverage": [
      "Tool selection and parameter validation",
      "Multi-step task success and state",
      "Safe handling of failures and retries",
      "User confirmation and permission boundaries",
      "Logs, traces and reproducibility."
    ],
    "deliverables": "Scenario and expected-state definitions, reviewed action traces, outcome and failure analysis, regression candidates.",
    "approach": "Define permitted tools/actions → prepare synthetic task environments → inspect state and outcomes → repeat and review failures.",
    "limitation": "",
    "faqs": [
      {
        "question": "How do you prevent unwanted actions during testing?",
        "answer": "Use approved sandbox/staging systems, constrained tools, test accounts and confirmation requirements."
      },
      {
        "question": "Can you assess different agent versions?",
        "answer": "Yes, using agreed comparable tasks and settings."
      }
    ]
  },
  {
    "slug": "ai-generated-app-testing",
    "name": "Testing AI-Built & AI-Generated Applications",
    "headline": "A working demo is only the beginning.",
    "intro": "Obtain independent verification of an application built with AI coding assistance, whether you are preparing for launch or improving a prototype. Focus on business-critical behavior and overlooked edge cases.",
    "risks": [
      "Incomplete input validation",
      "missing role enforcement",
      "fragile integrations",
      "unreliable payments or persistence."
    ],
    "coverage": [
      "User journeys and acceptance criteria",
      "Forms and validation",
      "Permissions and session behavior",
      "API and integration failure handling",
      "Basic accessibility and browser compatibility."
    ],
    "deliverables": "Scoped launch-risk assessment, reproducible bug list, prioritized fixes, coverage gaps and suggested regression checks.",
    "approach": "Agree intended product behavior and safe access → test critical and negative scenarios → document findings and retest scope.",
    "limitation": "",
    "faqs": [
      {
        "question": "Do we need an engineering team or specification?",
        "answer": "Not necessarily; clear intended behavior and access to a testable build help define scope."
      },
      {
        "question": "Can you fix every issue too?",
        "answer": "This is an independent QA service; implementation support, if needed, is a separate agreed service."
      }
    ]
  },
  {
    "slug": "qa-consulting",
    "name": "QA Strategy & Quality Engineering Consulting",
    "headline": "Establish a quality practice your team can actually sustain.",
    "intro": "Align product risks, test layers, responsibilities and release criteria with engineering delivery. Start with the process that fits the current team, then evolve it as the product grows.",
    "risks": [
      "QA starts too late",
      "unclear severity/ownership",
      "process disconnected from delivery."
    ],
    "coverage": [
      "Quality maturity assessment",
      "Risk and test strategy",
      "Defect workflow and ownership",
      "Release criteria and quality metrics",
      "Practical roadmaps and handover."
    ],
    "deliverables": "Current-state assessment, prioritized roadmap, test strategy, responsibilities and proposed measures.",
    "approach": "Assess actual release practice → define lean quality process → pilot with the team → revise and hand off.",
    "limitation": "",
    "faqs": [
      {
        "question": "Can you help a startup without QA?",
        "answer": "Yes; start with critical journeys and achievable release criteria."
      },
      {
        "question": "Will you impose a specific tool or process?",
        "answer": "No; recommendations depend on product, risk, team and existing workflow."
      }
    ]
  },
  {
    "slug": "fractional-qa-lead",
    "name": "Fractional QA Lead & Test Leadership",
    "headline": "Senior quality leadership without a full-time hire.",
    "intro": "Add experienced QA direction at an agreed level of involvement, from test strategy and risk reviews to technical mentoring and selected hands-on checks.",
    "risks": [
      "No QA ownership",
      "inconsistent release decisions",
      "growing teams without automation direction."
    ],
    "coverage": [
      "Quality strategy and prioritization",
      "Release-risk discussion",
      "Automation architecture guidance",
      "Mentoring and feedback",
      "Metrics and stakeholder communication."
    ],
    "deliverables": "Agreed working cadence, quality priorities, review notes, decision support and progress evidence.",
    "approach": "Define responsibilities and time allocation → align priorities with engineering → work in existing tools and report.",
    "limitation": "",
    "faqs": [
      {
        "question": "Does this replace an internal QA manager?",
        "answer": "It can provide interim or complementary leadership; scope and authority are agreed upfront."
      },
      {
        "question": "Can you support us during hiring?",
        "answer": "Yes, where availability and agreed responsibilities align."
      }
    ]
  },
  {
    "slug": "qa-outsourcing",
    "name": "Dedicated QA Engineers & Testing Outsourcing",
    "headline": "Extend your engineering team with focused testing capacity.",
    "intro": "Scope an embedded QA engagement around your product, delivery cadence and technical needs. Start with agreed responsibilities and extend only when the working arrangement is a fit.",
    "risks": [
      "Short-term coverage gaps",
      "insufficient automation skills",
      "inconsistent handover."
    ],
    "coverage": [
      "Embedded testing",
      "Automation support",
      "Assigned workflows and reporting",
      "Knowledge transfer",
      "Coverage aligned to sprint/release priorities."
    ],
    "deliverables": "Written scope, agreed capacity and cadence, issue and test evidence in agreed tools, maintained documentation and handover.",
    "approach": "Confirm capability and availability → define outcomes → integrate into team workflows → review progress.",
    "limitation": "Capacity, responsibilities and handover are agreed before an ongoing engagement begins.",
    "faqs": [
      {
        "question": "Can you provide several engineers immediately?",
        "answer": "Capacity is confirmed case by case; no immediate staffing guarantee."
      },
      {
        "question": "Who owns test assets?",
        "answer": "Agree deliverables, access and IP ownership in the contract before work starts."
      }
    ]
  },
  {
    "slug": "continuous-testing",
    "name": "CI/CD Quality Engineering & Continuous Testing",
    "headline": "Bring meaningful quality signals into every relevant build.",
    "intro": "Design test execution and reporting for the delivery pipeline so developers can investigate failures promptly and understand what an automated check covers.",
    "risks": [
      "Unreliable gates",
      "long feedback loops",
      "missing test evidence",
      "ignored failures."
    ],
    "coverage": [
      "Pull-request and pipeline checks",
      "Test layers and parallelism",
      "Environment/test-data dependencies",
      "Test artifacts and failure triage",
      "Agreed thresholds and release gates."
    ],
    "deliverables": "Pipeline changes or documented plan, check definitions, reporting artifacts, failure guidance and maintenance instructions.",
    "approach": "Audit current pipeline → select high-value checks → integrate in approved branches/environments → validate failure and pass behavior.",
    "limitation": "",
    "faqs": [
      {
        "question": "Will QA checks block every release?",
        "answer": "Agree severity and gate behavior with engineering; not every finding has the same impact."
      },
      {
        "question": "Can you work with our CI system?",
        "answer": "Yes, scope against the actual tools and permissions; do not assume platform access."
      }
    ]
  }
];
export const industries: QaEntry[] = [
  {
    "slug": "fintech-payments",
    "name": "Fintech and Payment Software Testing",
    "headline": "Quality engineering for payment journeys that need to work every time.",
    "intro": "Verify transaction experiences across customer interfaces, payment integrations and backend state transitions, with risk priorities informed by significant prior professional payments experience.",
    "risks": [
      "Card and alternative payment initiation",
      "authentication/3DS",
      "retries, failures and duplicate operations",
      "refunds and subscriptions."
    ],
    "coverage": [
      "Checkout across web/mobile/WebViews",
      "Payment status and webhook consistency",
      "Idempotency and error paths",
      "Tokenization and agreed test instruments",
      "Transaction visibility and integration contracts."
    ],
    "deliverables": "Critical transaction coverage map, reproducible defect evidence with test data, residual risk and regression recommendation.",
    "limitation": "",
    "faqs": [
      {
        "question": "Can you test live payments?",
        "answer": "Prefer sandbox/test instruments; live actions require explicit authorization and safeguards."
      },
      {
        "question": "Do you provide PCI certification?",
        "answer": "No; software QA can support agreed checks but does not confer compliance."
      }
    ]
  },
  {
    "slug": "ecommerce-retail",
    "name": "E-commerce & Retail Application Testing",
    "headline": "Protect the moments that turn browsing into successful orders.",
    "intro": "Test the commercial journey from browsing and cart changes to discounts, payment, confirmation and after-purchase workflows across relevant customer devices.",
    "risks": [
      "Cart and promotions",
      "checkout and failed payment recovery",
      "order lifecycle",
      "mobile and peak-event behavior."
    ],
    "coverage": [
      "Pricing and currency",
      "Guest and account checkout",
      "Device and browser combinations",
      "Integration state consistency",
      "Agreed performance workloads."
    ],
    "deliverables": "Customer-journey matrix, severity-based findings, prioritized regression scope and retest notes.",
    "limitation": "",
    "faqs": [
      {
        "question": "Can you test during a promotion launch?",
        "answer": "Scope an agreed pre-launch assessment and safe load test."
      },
      {
        "question": "Can you test marketplace or store integrations?",
        "answer": "Yes, where authorized environments and supported workflows are available."
      }
    ]
  },
  {
    "slug": "shopify-integrations",
    "name": "Shopify App and Commerce Integration Testing",
    "headline": "Verify merchant-facing integrations before they reach real stores.",
    "intro": "Assess storefront and commerce integration behavior in approved test stores, from installation and configuration to customer purchases and order events.",
    "risks": [
      "App installation/reconfiguration",
      "theme/storefront differences",
      "checkout handoff",
      "webhook and order state."
    ],
    "coverage": [
      "Merchant setup and permissions",
      "Theme/browser compatibility",
      "Shopify and WooCommerce integration journeys as separately scoped",
      "Webhooks/retries",
      "Payment and order consistency."
    ],
    "deliverables": "Merchant and customer scenario coverage, observed integration failures, device matrix and release risks.",
    "limitation": "",
    "faqs": [
      {
        "question": "Can you guarantee app marketplace approval?",
        "answer": "No; test readiness against agreed requirements, with approval decisions made by the platform."
      },
      {
        "question": "Can you work without access to live stores?",
        "answer": "Yes; use development stores or staging when available."
      }
    ]
  },
  {
    "slug": "saas-enterprise",
    "name": "SaaS & Enterprise Software QA",
    "headline": "Test the workflows teams depend on every day.",
    "intro": "Verify business-critical SaaS journeys across roles, tenants, integrations and release changes, using the right balance of exploration and automation.",
    "risks": [
      "Onboarding and login",
      "permissions and tenant boundaries",
      "billing/account lifecycle",
      "integrations and reporting."
    ],
    "coverage": [
      "Role-based access",
      "Workflow transitions",
      "Cross-tenant boundaries in authorized environments",
      "API contracts",
      "Automation and pipeline feedback."
    ],
    "deliverables": "Risk-based workflow map, issue evidence, regression candidate list and quality recommendations.",
    "limitation": "",
    "faqs": [
      {
        "question": "Can you test complex role hierarchies?",
        "answer": "Agree test accounts, expected permissions and representative combinations."
      },
      {
        "question": "Can you help us build QA from scratch?",
        "answer": "Yes, through a scoped quality strategy engagement."
      }
    ]
  },
  {
    "slug": "ai-generative-ai",
    "name": "AI Product Testing & Evaluation Services",
    "headline": "Evaluate AI products against the outcomes your users expect.",
    "intro": "Test generative AI applications, assistants and action-taking agents with representative scenarios, agreed rubrics and reviewable evidence.",
    "risks": [
      "Knowledge-grounded response",
      "tool-based task completion",
      "unexpected/fallback output",
      "model/prompt updates."
    ],
    "coverage": [
      "Behavioral evaluation",
      "Grounding and format",
      "Agent action traces",
      "Safety/privacy checks within scope",
      "Model regression and cost/latency where available."
    ],
    "deliverables": "Evaluation criteria, test cases, documented observations and comparison report with limitations.",
    "limitation": "",
    "faqs": [
      {
        "question": "Can you test AI with deterministic assertions alone?",
        "answer": "Not reliably for free-form outputs; use criteria, repeated runs and human review when appropriate."
      },
      {
        "question": "Do you need our confidential prompts?",
        "answer": "Only necessary approved access; use synthetic or redacted data whenever feasible."
      }
    ]
  },
  {
    "slug": "proptech",
    "name": "PropTech and Booking Platform Testing",
    "headline": "Verify the journeys that connect people, properties and services.",
    "intro": "Assess listing, booking, account and service experiences across devices, with particular attention to state transitions and communication between customer and operational systems.",
    "risks": [
      "Property discovery and availability",
      "booking or application",
      "payments or renewals",
      "customer support workflows."
    ],
    "coverage": [
      "Search/filter behavior",
      "Booking state and notifications",
      "Payment and cancellation scenarios",
      "Mobile apps",
      "Permissions and operational integrations."
    ],
    "deliverables": "User-role scenario matrix, workflow findings, high-priority regression candidates and retest summary.",
    "limitation": "",
    "faqs": [
      {
        "question": "Can you test booking availability under concurrent use?",
        "answer": "Yes, with an agreed environment, data and scenario limits."
      },
      {
        "question": "Can you test tenant/customer mobile apps?",
        "answer": "Yes, scope supported devices and roles."
      }
    ]
  },
  {
    "slug": "digital-health",
    "name": "Digital Health Software Testing",
    "headline": "Assess reliability and accessibility of sensitive digital workflows.",
    "intro": "Scope software QA for patient- or clinician-facing applications with careful access controls, representative workflows and appropriate test data. Clinical validation and regulated medical-device certification are outside standard QA scope.",
    "risks": [
      "Account/role transitions",
      "appointments or communications",
      "authorized data access",
      "accessible navigation."
    ],
    "coverage": [
      "Functional journeys",
      "Role and privacy-related checks",
      "Accessibility-oriented review",
      "Integration and error handling",
      "Documented evidence using permitted synthetic or redacted data."
    ],
    "deliverables": "Agreed non-clinical software coverage, private findings and retest evidence, limitations and escalation points.",
    "limitation": "Testing can cover agreed software workflows with suitable access and test data. Clinical validation and regulated medical-device certification are outside this service.",
    "faqs": [
      {
        "question": "Do you certify medical devices?",
        "answer": "No; formal regulated validation requires separately qualified specialists."
      },
      {
        "question": "Can you use patient data?",
        "answer": "Prefer synthetic or redacted information; any sensitive data access requires an agreed lawful, secure arrangement."
      }
    ]
  },
  {
    "slug": "data-analytics",
    "name": "Data Analytics and Data Workflow QA",
    "headline": "Help teams trust the data behind their decisions.",
    "intro": "Test agreed data transformations, API inputs and reporting behaviors with known expected outcomes and clear reconciliation checks.",
    "risks": [
      "Ingestion and transformation",
      "aggregations",
      "filtered reports",
      "permission-controlled dashboards."
    ],
    "coverage": [
      "Completeness and duplicates",
      "Schema and contract checks",
      "SQL-based validation where applicable",
      "Edge values and timezone handling",
      "Visual/report consistency and role access."
    ],
    "deliverables": "Validation cases, data discrepancies, reconciliation examples and recommendations, with limitations clearly noted.",
    "limitation": "The assessment is scoped to the data, platforms and access available. Pipeline engineering or remediation can be agreed separately.",
    "faqs": [
      {
        "question": "Do you need access to production data?",
        "answer": "Prefer representative fixtures/synthetic data and authorized environments."
      },
      {
        "question": "Can you validate AI-generated analytics?",
        "answer": "Scope model/evaluation checks separately with expected properties and a representative dataset."
      }
    ]
  }
];
export const evidence: QaEntry[] = [
  {
    "slug": "checkout-automation-scale",
    "name": "Scaling automated coverage for complex checkout journeys",
    "headline": "Scaling automated coverage for complex checkout journeys",
    "intro": "An example of prior professional work on scalable checkout automation, risk-based coverage and maintainable end-to-end testing.",
    "label": "Prior professional experience · Payments · Automation",
    "challenge": "A large checkout ecosystem includes many transaction combinations, platform differences and regression risks. Manual validation alone is difficult to scale.",
    "approach": "Prioritize customer-critical scenarios, structure reusable automation components, choose browser/API checks at appropriate layers, integrate execution and reporting with delivery workflows.",
    "lessons": "Risk-based selection, maintainable tests and stable execution matter more than test volume.",
    "kind": "Illustrative example based on prior professional experience",
    "faqs": []
  },
  {
    "slug": "regression-cycle-improvement",
    "name": "Shortening a repetitive release validation cycle",
    "headline": "Shortening a repetitive release validation cycle",
    "intro": "Prior professional quality engineering experience improving regression execution through automation and delivery-pipeline practices.",
    "label": "Prior professional experience · Regression and CI/CD",
    "challenge": "Repeated checkout regression consumed engineering time and made quick feedback difficult.",
    "approach": "Refine high-value test coverage, parallelize agreed automated execution, integrate results with pipeline reporting, monitor unstable checks and improve maintenance.",
    "lessons": "Measure test cycle duration, stability and actionable feedback, not only number of tests.",
    "kind": "Illustrative example based on prior professional experience",
    "faqs": []
  },
  {
    "slug": "cross-platform-checkout",
    "name": "Verifying checkout across platform boundaries",
    "headline": "Verifying checkout across platform boundaries",
    "intro": "Prior professional experience validating checkout journeys across browsers, WebViews, mobile SDKs and native platforms.",
    "label": "Prior professional experience · Web, Android, iOS",
    "challenge": "The same business transaction can behave differently in desktop browsers, mobile web, SDK integrations, WebViews and in-app browsers.",
    "approach": "Build risk-focused platform matrices, validate shared payment journeys as well as environment-specific behavior, coordinate end-to-end and integration checks.",
    "lessons": "Platform-aware coverage and reproducible evidence help distinguish product issues from environment-specific failures.",
    "kind": "Illustrative example based on prior professional experience",
    "faqs": []
  },
  {
    "slug": "ai-assisted-test-discovery",
    "name": "Exploring supervised AI-assisted test discovery",
    "headline": "Exploring supervised AI-assisted test discovery",
    "intro": "A proposed technical demonstration of supervised AI-assisted feature discovery, scenario design, controlled execution and evidence review.",
    "label": "Proposed technical demonstration",
    "challenge": "Rapid changes make it difficult to keep knowledge of features, risks and candidate scenarios current.",
    "approach": "A pilot would use a sample application and synthetic requirements. An agent would map features and suggest risk-based scenarios, then run only approved checks. A QA engineer would review the evidence and reproduce findings before reporting them.",
    "lessons": "A discovery signal is not proof of correct behavior, and unverified agent observations are not confirmed defects.",
    "kind": "Proposed technical workflow",
    "faqs": []
  }
];
