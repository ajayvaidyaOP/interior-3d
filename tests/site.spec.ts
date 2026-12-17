import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("brand, footer, and links are consistent", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle(/Royal Raje Interior/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("beautifully yours");
  const footer = page.getByRole("contentinfo");
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.getByRole("img", { name: /Royal Raje Interior/ })).toBeVisible();
  const logo = footer.getByRole("img", { name: /Royal Raje Interior/ });
  await expect(logo).toHaveAttribute("src", "/images/royal-raje-crest.png");
  await expect.poll(() => logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(footer.getByRole("link", { name: "+91 74278 58138", exact: true })).toHaveAttribute("href", "tel:+917427858138");
  await expect(footer.getByRole("link", { name: "+91 86965 34480", exact: true })).toHaveAttribute("href", "tel:+918696534480");
  await expect(footer.getByRole("link", { name: /Get directions/ })).toHaveAttribute("href", /google.com\/maps\/search/);
  await expect(footer.getByRole("link", { name: /Instagram/ })).toHaveAttribute("href", "https://www.instagram.com/rr.interiorior/");
  const invalidAnchors = await page.locator('a[href^="#"]').evaluateAll((links) => links.filter((link) => !document.getElementById(link.getAttribute("href")!.slice(1))).map((link) => link.getAttribute("href")));
  expect(invalidAnchors).toEqual([]);
  expect(errors).toEqual([]);
});

test("footer privacy and terms dialogs work with keyboard dismissal", async ({ page }) => {
  await page.goto("/");
  const privacy = page.getByRole("button", { name: "Privacy Policy", exact: true });
  await privacy.click();
  const dialog = page.getByRole("dialog", { name: "Your privacy matters." });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("only after you send that message");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(privacy).toBeFocused();
  await page.getByRole("button", { name: "Terms of Use" }).click();
  await expect(page.getByRole("dialog", { name: "A few thoughtful details." })).toBeVisible();
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
});

test("enquiry validates and hands the correct message to WhatsApp", async ({ page, context }) => {
  await context.route("https://wa.me/**", (route) => route.fulfill({ status: 200, contentType: "text/html", body: "<title>WhatsApp test handoff</title>" }));
  await page.goto("/");
  const form = page.getByRole("form", { name: "Project enquiry" });
  await form.scrollIntoViewIfNeeded();
  await form.getByRole("button", { name: /Discuss on WhatsApp/ }).click();
  await expect(form.getByText("Please enter your full name.")).toBeVisible();
  await expect(form.getByText("Enter a valid 10-digit Indian mobile number.")).toBeVisible();
  await form.getByLabel("Your name").fill("Aarav & Meera");
  await form.getByLabel("Phone number").fill("+91 98765 43210");
  await form.getByLabel("What are you planning?").selectOption("Modular Kitchen");
  await form.getByLabel("Project location").fill("Charholi, Pune");
  await form.getByLabel("A little about your space").fill("A kitchen with oak & brass.\nBudget discussion, please.");
  const popupPromise = context.waitForEvent("page");
  await form.getByRole("button", { name: /Discuss on WhatsApp/ }).click();
  const popup = await popupPromise;
  await popup.waitForLoadState("domcontentloaded");
  const url = new URL(popup.url());
  expect(url.origin + url.pathname).toBe("https://wa.me/917427858138");
  const message = url.searchParams.get("text");
  expect(message).toContain("Name: Aarav & Meera");
  expect(message).toContain("Phone: +91 9876543210");
  expect(message).toContain("Interested in: Modular Kitchen");
  expect(message).toContain("Location: Charholi, Pune");
  expect(message).toContain("oak & brass.\nBudget discussion");
  await expect(form.getByRole("status")).toContainText("Your enquiry is ready");
  await expect(form.getByRole("link", { name: /Continue to WhatsApp/ })).toHaveAttribute("href", popup.url());
  await popup.close();
});

test("floating chat is accessible and personalises the message", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open WhatsApp chat", exact: true });
  await trigger.click();
  const panel = page.getByRole("dialog", { name: "Royal Raje Interior", exact: true });
  await expect(panel).toBeVisible();
  await panel.getByLabel("Plan a modular kitchen").check();
  const link = await panel.getByRole("link", { name: "Start conversation" }).getAttribute("href");
  expect(new URL(link!).searchParams.get("text")).toContain("plan a modular kitchen");
  await page.keyboard.press("Escape");
  await expect(panel).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("design filters, 3D preview and project enquiry work", async ({ page }) => {
  await page.goto("/");
  const filters = page.getByRole("group", { name: "Filter design inspirations" });
  await filters.scrollIntoViewIfNeeded();
  await filters.getByRole("button", { name: "Kitchen", exact: true }).click();
  await expect(filters.getByRole("button", { name: "Kitchen", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "View The Dream House design" })).not.toBeVisible();
  await page.getByRole("button", { name: "View Slate & Brass design" }).click();
  const preview = page.getByRole("dialog", { name: "Slate & Brass", exact: true });
  await expect(preview).toBeVisible();
  await expect(preview.getByRole("link", { name: /Discuss a similar space/ })).toHaveAttribute("href", /https:\/\/wa.me\/917427858138/);
  await page.keyboard.press("Escape");
  await expect(preview).not.toBeVisible();
  await filters.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.getByRole("button", { name: "View The Dream House design" })).toBeVisible();
});

test("mobile menu, FAQs and viewport layout work with reduced motion", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog", { name: "Explore Royal Raje Interior" });
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: "Contact", exact: true }).click();
    await expect(menu).not.toBeVisible();
    await expect(page.locator("#contact")).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.style.overflow)).not.toBe("hidden");
  }
  const question = page.getByText("Can you take care of the entire home?", { exact: true });
  await question.click();
  await expect(page.locator("details[open]")).toContainText("We agree on the scope");
  const dimensions = await page.evaluate(() => ({ viewport: innerWidth, page: document.documentElement.scrollWidth }));
  expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport);
});

test("normal-motion section navigation and back to top work", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("dialog", { name: "Explore Royal Raje Interior" }).getByRole("link", { name: "Contact", exact: true }).click();
  } else {
    await page.getByRole("navigation", { name: "Main navigation", exact: true }).getByRole("link", { name: "Contact", exact: true }).click();
  }
  await expect(page.locator("#contact")).toBeInViewport();
  await page.getByRole("contentinfo").getByRole("link", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(20);
});

test("a blocked WhatsApp window still leaves a usable handoff link", async ({ page }) => {
  await page.addInitScript(() => { window.open = () => null; });
  await page.goto("/");
  const form = page.getByRole("form", { name: "Project enquiry" });
  await form.getByLabel("Your name").fill("Meera Patil");
  await form.getByLabel("Phone number").fill("9876543210");
  await form.getByLabel("What are you planning?").selectOption("Wardrobes & Furniture");
  await form.getByRole("button", { name: /Discuss on WhatsApp/ }).click();
  const fallback = form.getByRole("link", { name: /Continue to WhatsApp/ });
  await expect(fallback).toBeVisible();
  expect(new URL((await fallback.getAttribute("href"))!).searchParams.get("text")).toContain("Wardrobes & Furniture");
});

test("page and WhatsApp panel pass automated accessibility checks", async ({ page }) => {
  // Audit stable content, rather than sampling colours halfway through a reveal.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const content = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(content.violations).toEqual([]);
  await page.getByRole("button", { name: "Open WhatsApp chat", exact: true }).click();
  const chat = await new AxeBuilder({ page }).include("#whatsapp-chat").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(chat.violations).toEqual([]);
});

test("small mobile screens keep the hero and navigation usable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toBeVisible();
  const bounds = await heading.boundingBox();
  expect(bounds).not.toBeNull();
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(320);
  await expect(page.getByRole("link", { name: /Explore our designs/ })).toBeVisible();
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("dialog", { name: "Explore Royal Raje Interior" })).toBeVisible();
  await page.keyboard.press("Escape");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
