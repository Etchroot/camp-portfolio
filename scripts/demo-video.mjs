// 사용법: node scripts/demo-video.mjs [저장폴더]
// 배포된 포트폴리오 사이트와 넥슨 지원용 사이트를 차례로 훑는 약 1분짜리 시연 영상을 찍는다.
// 결과는 webm이고 ffmpeg로 mp4로 바꾼다.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const out = process.argv[2] ?? "demo-video";
mkdirSync(out, { recursive: true });
const CAMP = "https://camp-portfolio-phi.vercel.app";
const NEXON = "https://nexon-portfolio.pages.dev";
const size = { width: 1280, height: 720 };

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: size, recordVideo: { dir: out, size } });
const page = await context.newPage();

// 지금 위치에서 목표 위치까지 부드럽게 내린다.
async function glide(target, ms) {
  await page.evaluate(
    ([to, duration]) =>
      new Promise((resolve) => {
        const from = window.scrollY;
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          window.scrollTo(0, from + (to - from) * eased);
          if (t < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      }),
    [target, ms],
  );
}
const topOf = (selector) =>
  page.evaluate((s) => {
    const el = document.querySelector(s);
    return el ? el.getBoundingClientRect().top + window.scrollY - 80 : 0;
  }, selector);
const pageHeight = () => page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
const quiet = () => page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });

// 1. 포트폴리오 첫 화면
await page.goto(CAMP, { waitUntil: "networkidle" });
await quiet();
await page.waitForTimeout(3000);
await glide(await topOf("#projects"), 2500);
await page.waitForTimeout(2500);
await glide(await topOf("#all-projects"), 2500);
await page.waitForTimeout(2500);
await glide(await topOf("#about"), 2500);
await page.waitForTimeout(4000);
await glide(await topOf("#history"), 2000);
await page.waitForTimeout(2500);

// 2. 케이스 하나
await page.goto(CAMP + "/projects/imaginarena", { waitUntil: "networkidle" });
await quiet();
await page.waitForTimeout(1500);
await glide(await pageHeight(), 9000);
await page.waitForTimeout(1000);

// 3. 넥슨 지원용으로 다시 만든 사이트. 연락처가 있는 맨 아래까지는 내리지 않는다.
await page.goto(NEXON, { waitUntil: "networkidle" });
await quiet();
await page.waitForTimeout(3000);
await glide((await pageHeight()) * 0.6, 13000);
await page.waitForTimeout(1500);

await context.close();
const file = await page.video().path();
await browser.close();
console.log(file);
