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
  assert.match(html, /把答案留在画面里/);
  assert.match(html, /完整片单收录 24 部作品/);
  assert.doesNotMatch(html, /resume-2026|查看 2026 简历|值得被看见/);
});

test("server-renders the complete categorized work index", async () => {
  const response = await render("/works");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /全部作品/);
  assert.match(html, /24 PROJECTS/);
  assert.match(html, /AIGC 叙事/);
  assert.match(html, /实拍广告与宣传/);
  assert.match(html, /AIGC 实验广告/);
  assert.match(html, /陌生人Ⅰ/);
  assert.match(html, /QM710 \+ QK300 套装/);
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
  assert.match(showcase, /role="dialog"/);
  assert.match(showcase, /aria-live="polite"/);
  assert.match(showcase, /ArrowLeft/);
  assert.doesNotMatch(page, /files\/resume|resume-2026/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /@media\s*\(max-width:\s*720px\)/);

  await access(new URL("../public/media/works/aigc-reel.mp4", import.meta.url));
  await access(new URL("../public/images/works/shan-ying.jpg", import.meta.url));
});
