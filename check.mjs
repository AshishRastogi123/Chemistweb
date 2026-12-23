import { chromium } from "playwright";
import { createServer } from "vite";
const server = await createServer({ server: { port: 0 } });
await server.listen();
const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({ reducedMotion: "reduce", hasTouch: true });
page.on("pageerror", console.error);
page.setDefaultTimeout(3500);
await page.goto(server.resolvedUrls.local[0]);
for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1280, 720],
  [1160, 768],
  [1061, 780],
  [1024, 768],
  [901, 620],
  [900, 600],
  [820, 1180],
  [768, 1024],
  [740, 360],
  [640, 360],
  [568, 320],
  [430, 932],
  [390, 844],
  [375, 667],
  [360, 800],
  [320, 568],
]) {
  await page.setViewportSize({ width, height });
  await page.evaluate(() => document.fonts.ready);
  const issues = await page.evaluate(() => {
    const controls = [
      ...document.querySelectorAll("a, button, input, select, summary"),
    ];
    return controls
      .filter((el) => {
        const rect = el.getBoundingClientRect();
        return (
          rect.width &&
          (rect.left < 0 ||
            rect.right > innerWidth ||
            rect.height < 44 ||
            el.scrollWidth > el.clientWidth + 1)
        );
      })
      .map((el) => el.outerHTML.slice(0, 100));
  });
  if (
    issues.length ||
    (await page.evaluate(() => document.documentElement.scrollWidth)) > width
  )
    throw Error("Layout issue at " + width + ": " + issues.join(", "));
  if (width === 568 || width === 320) {
    await page.getByRole("button", { name: "Toggle menu" }).tap();
    await page.locator('nav a[href="#demos"]').tap();
    await page.locator("nav").waitFor({ state: "hidden" });
    await page.locator("#demos .shop button").first().tap();
    const dialog = page.locator("dialog[open]");
    if (
      await dialog.evaluate(
        (el) =>
          el.scrollWidth > el.clientWidth || el.offsetHeight > innerHeight,
      )
    )
      throw Error("Dialog overflow");
    await dialog.getByRole("button", { name: "Close preview" }).tap();
  }
  console.log(width, height, "OK");
}
async function checkWhatsapp(selector, phrase) {
  const url = new URL(await page.locator(selector).getAttribute("href"));
  if (
    url.origin + url.pathname !== "https://wa.me/918445631880" ||
    !url.searchParams.get("text")?.includes(phrase)
  )
    throw Error(selector);
}
for (const selector of [
  "header .btn",
  ".hero .btn:first-child",
  ".plan:first-child .btn",
])
  await checkWhatsapp(selector, "free demo");
await checkWhatsapp(".hero .wa", "book a free demo");
await page.locator(".hero .rx").click();
await page.locator("dialog[open] input").setInputFiles({
  name: "test.pdf",
  mimeType: "application/pdf",
  buffer: Buffer.from("test"),
});
await page.getByText("Sample selected").waitFor();
await page.keyboard.press("Escape");
for (const tab of await page.locator("#demos [aria-pressed]").all()) {
  await tab.click();
  await checkWhatsapp("#demos .wa", "book a free demo");
  await page.locator("#demos .shop button").first().click();
  await page.getByText("Quick order", { exact: true }).first().click();
  await page.getByText("WhatsApp order preview").waitFor();
  await page.keyboard.press("Escape");
}
await page.locator("summary").first().click();
await page.locator("details[open] p").waitFor();
await page.locator(".plan .btn").last().click();
if ((await page.locator("select").inputValue()) !== "1") throw Error("plan");
for (const [key, value] of Object.entries({
  owner: "Example",
  store: "Example",
  phone: "9876543210",
  city: "Delhi",
}))
  await page.locator("[name=" + key + "]").fill(value);
await page.locator("#book button").click();
await page.getByRole("status").waitFor();
console.log("Passed");
await browser.close();
await server.close();
