import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const base = "/quality-engineering";
const internalGuidance = /Confirm competency before publication|Market this as an AI-assisted|Do not advertise|Avoid inventing benchmark|Proposed offering; owner confirms|Validate actual expertise before/;

async function expectQaHeaderCta(page: Page) {
  if ((page.viewportSize()?.width ?? 1280) < 1024) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.locator("header.sticky a[href='#qa-consultation']:visible")).toBeVisible();
    await page.getByRole("button", { name: "Open navigation menu" }).click();
  } else {
    await expect(page.locator("header.sticky a[href='#qa-consultation']")).toBeVisible();
  }
}

test("homepage shows the verified credentials and professional links", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Better test coverage/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Experience you can check." })).toBeVisible();
  await expect(page.getByRole("link", { name: /View certificate/i })).toHaveCount(2);
  await expect(page.locator("footer a[href='https://www.linkedin.com/in/baala-murugan/']")).toBeVisible();
  await expect(page.locator("footer a[href='https://github.com/baalarazor']")).toBeVisible();
});

test("service directory groups every service exactly once", async ({ page }) => {
  await page.goto(`${base}/services`);
  for (const name of ["Software Testing", "AI-native QA", "QA Consulting & Outsourcing"]) {
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  }
  await expect(page.locator(`main a[href^='${base}/services/']`)).toHaveCount(18);
  await expect(page.locator("footer")).toHaveCount(1);
});

test("detail pages show customer-facing limits, related links and a selected service", async ({ page }) => {
  await page.goto(`${base}/services/agentic-qa`);
  await expectQaHeaderCta(page);
  await expect(page.getByRole("heading", { name: "Scope and limitations" })).toBeVisible();
  await expect(page.locator("main")).not.toContainText(internalGuidance);
  await expect(page.getByRole("heading", { name: "Related QA work" })).toBeVisible();
  await expect(page.locator("main a[href*='/industries/']").first()).toBeVisible();
  await expect(page.locator("select[name='interest']")).toHaveValue("Agentic QA & AI-Assisted Software Testing");
});

test("industry and experience details carry relevant enquiry context", async ({ page }) => {
  for (const path of [`${base}/industries/fintech-payments`, `${base}/case-studies/checkout-automation-scale`]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: "Related QA work" })).toBeVisible();
    await expect(page.locator("main a[href*='/services/']").first()).toBeVisible();
    await expect(page.locator("select[name='interest']")).not.toHaveValue("");
    await expect(page.locator("main")).not.toContainText(internalGuidance);
    await expect(page.locator("footer")).toHaveCount(1);
  }
});

test("engagement links preselect the requested model", async ({ page }) => {
  await page.goto(`${base}/engagement-models?interest=Fractional%20QA%20Lead#qa-consultation`);
  await expect(page.locator("select[name='interest']")).toHaveValue("Fractional QA Lead");
});

test("language switch keeps QA visitors on a German QA consultation route", async ({ page }) => {
  await page.goto(`${base}/services/test-automation`);
  await page.getByRole("button", { name: "DE", exact: true }).click();
  await expect(page).toHaveURL(/\/de\/quality-engineering$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expectQaHeaderCta(page);
  await expect(page.getByRole("heading", { name: "Erfahrung, die sich belegen lässt." })).toBeVisible();
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/quality-engineering$/);
});

test("contact form validates inputs and submits only to a mocked local endpoint", async ({ page }) => {
  let captured: Record<string, string> | undefined;
  await page.route("**/api/contact", async (route) => {
    captured = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true }) });
  });
  await page.goto(`${base}/services/test-automation#qa-consultation`);
  await page.getByRole("button", { name: "Send your enquiry" }).click();
  await expect(page.locator("input[name='name']")).toHaveAttribute("required", "");
  await page.locator("input[name='name']").fill("Local QA Test");
  await page.locator("input[name='email']").fill("qa@example.test");
  await page.locator("textarea[name='message']").fill("Testing the local consultation flow.");
  await page.getByRole("button", { name: "Send your enquiry" }).click();
  await expect(page.getByRole("status")).toContainText("message has been sent");
  expect(captured?.message).toContain("Test Automation & Playwright Consulting");
  expect(captured?.message).toContain("Page: Test Automation & Playwright Consulting");
});

test("sitemap and canonical metadata reflect the public QA routes", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/quality-engineering/services/test-automation");
  expect(sitemap).not.toContain("/quality-engineering/services/security-testing");
  await page.goto(`${base}/services/test-automation`);
  await expect(page.locator("link[rel='canonical']")).toHaveAttribute("href", "https://thedigitalmove.com/quality-engineering/services/test-automation");
});

test("mobile layout has no horizontal overflow and keeps the QA CTA accessible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  const sizes = await page.evaluate(() => ({ viewport: window.innerWidth, document: document.documentElement.scrollWidth }));
  expect(sizes.document).toBeLessThanOrEqual(sizes.viewport);
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(page.getByRole("link", { name: "Start Our Conversation" })).toHaveAttribute("href", "#qa-consultation");
});

test("QA landing has no detectable axe violations", async ({ page }) => {
  await page.goto(base);
  await expect(page.getByRole("heading", { name: /Build faster. Release with confidence/i })).toBeVisible();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
