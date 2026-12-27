import { expect, Page, test } from "@playwright/test";

const SECTION_HEADINGS = [
  "About me:",
  "Work experience:",
  "Tech Stack:",
  "Resume:",
  "Education:",
  "Projects:",
  "Contact:",
];

const MODE_BACKGROUNDS = {
  Light: "rgb(245, 239, 227)",
  Dark: "rgb(15, 23, 42)",
  Colourblind: "rgb(17, 22, 28)",
};

const waitForSplash = async (page: Page) => {
  await page.waitForSelector("#loading-screen", {
    state: "detached",
    timeout: 15_000,
  });
};

const modeButton = (page: Page, label: string) =>
  page.getByRole("radio", { name: label, exact: true });

test.beforeEach(async ({ page }) => {
  await page.route(/^https:\/\//, (route) => route.abort());
  await page.goto("/");
  await waitForSplash(page);
});

test("every section heading is on the page", async ({ page }) => {
  for (const heading of SECTION_HEADINGS) {
    await expect(page.getByText(heading, { exact: true })).toBeVisible();
  }
});

test("the social dock links out to every account", async ({ page }) => {
  const dock = page.getByRole("contentinfo", { name: "Social links" });
  await expect(dock).toBeVisible();
  for (const label of ["GitHub", "LinkedIn", "X", "Steam"]) {
    const link = dock.getByRole("link", { name: label, exact: true });
    await expect(link).toHaveAttribute("href", /^https:\/\/\S+$/);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
});

test("the contact section copies the email", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await expect(page.locator("#contact-section")).toBeVisible();
  await expect(page.getByLabel("Contact details")).toHaveCount(0);

  await page.getByTestId("copy-email").click();
  const copiedEmail = await page.evaluate(() => navigator.clipboard.readText());
  expect(copiedEmail).toContain("@");
});

test("the email link offers a mail provider for each service", async ({
  page,
}) => {
  const email = (
    (await page.getByTestId("email-link").textContent()) ?? ""
  ).trim();
  expect(email).not.toEqual("");

  await page.getByTestId("email-link").click();
  await expect(
    page.getByRole("heading", { name: "Send a mail via any of the following" })
  ).toBeVisible();

  const providers = [
    { id: "mail-gmail", host: "mail.google.com" },
    { id: "mail-outlook", host: "outlook.live.com" },
    { id: "mail-yahoo", host: "compose.mail.yahoo.com" },
    { id: "mail-proton", host: "mail.proton.me" },
  ];
  for (const provider of providers) {
    const link = page.getByTestId(provider.id);
    const href = await link.getAttribute("href");
    expect(href).toContain(provider.host);
    expect(href).toContain(encodeURIComponent(email));
    await expect(link).toHaveAttribute("target", "_blank");
  }
});

test("the colour mode starts on dark", async ({ page }) => {
  await expect(modeButton(page, "Dark")).toHaveAttribute(
    "aria-checked",
    "true"
  );
  await expect(modeButton(page, "Light")).toHaveAttribute(
    "aria-checked",
    "false"
  );
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    MODE_BACKGROUNDS.Dark
  );
});

test("each colour mode repaints the page", async ({ page }) => {
  for (const label of ["Light", "Colourblind", "Dark"]) {
    await modeButton(page, label).click();
    await expect(modeButton(page, label)).toHaveAttribute(
      "aria-checked",
      "true"
    );
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      MODE_BACKGROUNDS[label as keyof typeof MODE_BACKGROUNDS]
    );
  }
});

test("the chosen colour mode survives a reload", async ({ page }) => {
  await modeButton(page, "Light").click();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    MODE_BACKGROUNDS.Light
  );

  await page.reload();
  await waitForSplash(page);

  await expect(modeButton(page, "Light")).toHaveAttribute(
    "aria-checked",
    "true"
  );
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    MODE_BACKGROUNDS.Light
  );
});

test("saved preferences apply before the app loads", async ({ page }) => {
  await page.evaluate(() => {
    window.localStorage.setItem("theme-mode", "light");
    window.localStorage.setItem("text-scale", "150");
    window.localStorage.setItem("dyslexic-font", "true");
  });
  await page.route(/\.js(\?|$)/, (route) => route.abort());
  await page.goto("/");

  await expect(page.locator("#loading-screen")).toHaveCSS(
    "background-color",
    MODE_BACKGROUNDS.Light
  );
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    MODE_BACKGROUNDS.Light
  );
  await expect(page.locator("html")).toHaveCSS("font-size", "24px");
  await expect(page.locator("#loading-screen p").first()).toHaveCSS(
    "font-family",
    /OpenDyslexic/
  );
});

test("the text size steps up and down", async ({ page }) => {
  const larger = page.getByRole("button", { name: "Increase text size" });
  const smaller = page.getByRole("button", { name: "Decrease text size" });

  await expect(page.locator("html")).toHaveCSS("font-size", "16px");
  await larger.click();
  await expect(page.locator("html")).toHaveCSS("font-size", "20px");
  await smaller.click();
  await expect(page.locator("html")).toHaveCSS("font-size", "16px");
  await expect(smaller).toBeDisabled();
});

test("the dyslexic font toggle switches the body font", async ({ page }) => {
  const toggle = page.getByRole("button", { name: "Dyslexia friendly font" });
  await expect(page.locator("body")).not.toHaveCSS(
    "font-family",
    /OpenDyslexic/
  );
  await toggle.click();
  await expect(page.locator("body")).toHaveCSS("font-family", /OpenDyslexic/);
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
});

test("an unknown address shows the 404 and returns home", async ({ page }) => {
  await page.goto("/none");
  await expect(page.getByRole("img", { name: "404" })).toBeVisible();
  await page.getByRole("link", { name: "Back home" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page).toHaveURL("/");
  await expect(page.locator("#loading-screen")).toHaveCount(0, {
    timeout: 1_000,
  });
});
