import { expect, Page, test } from "@playwright/test";

const TABS = ["About Me", "Work Experience", "Projects", "Education", "Contact"];
const REPOSITORIES_URL = "https://github.com/surajsureshkumar?tab=repositories";

const MODE_BACKGROUNDS = {
  Light: "rgb(241, 245, 249)",
  Dark: "rgb(15, 23, 42)",
  Colourblind: "rgb(17, 22, 28)",
};

const waitForSplash = async (page: Page) => {
  await page.waitForSelector("#loading-screen", {
    state: "detached",
    timeout: 15_000,
  });
};

const openTab = async (page: Page, label: string) => {
  await page.getByRole("button", { name: label, exact: true }).click();
  await expect(
    page.getByRole("heading", { name: label, exact: true })
  ).toBeVisible();
};

const modeButton = (page: Page, label: string) =>
  page.getByRole("radio", { name: label, exact: true });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await waitForSplash(page);
});

test("every tab opens and closes", async ({ page }) => {
  for (const label of TABS) {
    await openTab(page, label);
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("heading", { name: label, exact: true })
    ).toBeHidden();
  }
});

test("about me links out to every social account", async ({ page }) => {
  await openTab(page, "About Me");
  for (const label of ["GitHub", "X", "Steam"]) {
    const link = page.getByRole("link", { name: label, exact: true });
    await expect(link).toHaveAttribute("href", /^https:\/\/\S+$/);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
});

test("the email hint explains that the address is clickable", async ({
  page,
}) => {
  await openTab(page, "Contact");
  await page.getByTestId("email-hint").hover();
  await expect(page.getByRole("tooltip")).toContainText(
    "opens a list of email providers"
  );
});

test("the email link offers a mail provider for each service", async ({
  page,
}) => {
  await openTab(page, "Contact");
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

test("the linkedin link opens in a new tab", async ({ page }) => {
  await openTab(page, "Contact");
  const link = page.getByTestId("linkedin-link");
  await expect(link).toHaveAttribute("href", /^https:\/\/\S+$/);
  await expect(link).toHaveAttribute("target", "_blank");
});

test("projects links to the repository list", async ({ page }) => {
  await openTab(page, "Projects");
  const link = page.getByRole("link", { name: "My repositories on GitHub" });
  await expect(link).toHaveAttribute("href", REPOSITORIES_URL);
  await expect(link).toHaveAttribute("target", "_blank");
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
});
