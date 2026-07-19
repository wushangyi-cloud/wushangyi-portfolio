import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the portfolio-led homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>吴尚峄｜导演与影像作品集<\/title>/);
  assert.match(html, /吴尚峄/);
  assert.match(html, /近期与代表作品/);
  assert.match(html, /WORK CABINET/);
  assert.match(html, /部分作品展示/);
  assert.match(html, /24 PROJECTS/);
  assert.match(html, /AIGC 实验广告/);
  assert.match(html, /BACKGROUND FILM/);
  assert.match(html, /项目合作与职位沟通/);
  assert.match(html, /QM710 \+ QK300 套装/);
  assert.match(html, /把答案留在画面里/);
  assert.doesNotMatch(html, /href="\/works"/);
  assert.doesNotMatch(html, /resume-2026|查看 2026 简历|值得被看见/);
});

test("keeps the legacy work URL pointed at the homepage cabinet", async () => {
  const response = await render("/works");
  assert.match(String(response.status), /^30[78]$/);
  assert.match(response.headers.get("location") ?? "", /\/#works$/);
});

test("keeps media, interactions and responsive behavior production-ready", async () => {
  const [page, data, showcase, packageJson, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/works-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/work-showcase.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.equal((data.match(/slug: "/g) ?? []).length, 24);
  assert.match(page, /无人机拍摄/);
  assert.match(page, /导演 \/ 合伙人<\/p>/);
  assert.match(page, /aigc-experimental-ad\.mp4/);
  assert.match(page, /id="works"/);
  assert.doesNotMatch(page, /hero-aperture/);
  assert.match(showcase, /role="dialog"/);
  assert.match(showcase, /aria-live="polite"/);
  assert.match(showcase, /ArrowLeft/);
  assert.match(showcase, /currentPage/);
  assert.match(showcase, /点击翻页/);
  assert.doesNotMatch(showcase, /scrollBy|scrollTo/);
  assert.match(showcase, /decoding="async"/);
  assert.match(showcase, /variant === "featured" && index < 2/);
  assert.match(showcase, /\[activeWork, visibleWorks\]/);
  assert.doesNotMatch(page, /files\/resume|resume-2026/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /@media\s*\(max-width:\s*720px\)/);

  await access(new URL("../public/media/works/aigc-reel.mp4", import.meta.url));
  await access(new URL("../public/media/works/aigc-experimental-ad.mp4", import.meta.url));
  await access(new URL("../public/images/works/shan-ying.jpg", import.meta.url));
});
