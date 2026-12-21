// 사용법: node scripts/shots.mjs [기본주소] [저장폴더] [접두어]
// 1440px와 390px로 첫 화면, 전체 페이지, 케이스 한 장, 없는 주소 화면을 찍는다.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3000";
const out = process.argv[3] ?? "docs/screenshots";
const prefix = process.argv[4] ?? "now";
mkdirSync(out, { recursive: true });

const pages = [
  ["home", "/"],
  ["case", "/projects/imaginarena"],
  ["case2", "/projects/snowglobe"],
  ["case3", "/projects/nugahallae"],
  ["case4", "/projects/janhyang"],
  ["case5", "/projects/deepsea"],
  ["case6", "/projects/naengtalk"],
  ["case7", "/projects/bubble"],
  ["case8", "/projects/clean-to-continue"],
  ["404", "/no-such-page"],
];

const browser = await chromium.launch();
// 폭을 바꾸려면 WIDTHS=1920,1440,1024,768,390 처럼 환경 변수로 준다.
const widths = (process.env.WIDTHS ?? "1440,390").split(",").map(Number);
for (const width of widths) {
  const page = await browser.newPage({
    viewport: { width, height: width <= 480 ? 844 : 900 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  for (const [name, path] of pages) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    if (name === "home") await page.screenshot({ path: `${out}/${prefix}-${width}-first.png` });
    // 늦게 불러오는 이미지를 모두 불러온 뒤 전체 페이지를 찍는다
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${out}/${prefix}-${width}-${name}.png`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(`${width}px ${name} 가로 넘침: ${overflow}px`);
  }
  await page.close();
}
await browser.close();
