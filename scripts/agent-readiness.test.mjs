import assert from "node:assert/strict";
import test from "node:test";

const origin = process.env.TEST_SITE_URL || "http://localhost:3137";
const canonical = "https://www.beebombshell.com";
const request = (path, accept = "text/html", options = {}) =>
  fetch(new URL(path, origin), { ...options, headers: { Accept: accept } });

function assertMarkdown(response, status) {
  assert.equal(response.status, status);
  assert.match(response.headers.get("content-type"), /^text\/markdown;\s*charset=utf-8$/i);
  const vary = response.headers.get("vary")?.toLowerCase().split(/,\s*/);
  assert.ok(vary?.includes("accept"));
}

test("homepage negotiates Markdown, advertises its alternate, and retains HTML metadata", async () => {
  const markdown = await request("/", "text/markdown");
  assertMarkdown(markdown, 200);
  const body = await markdown.text();
  assert.match(body, /^# .+\n/);
  assert.match(body, /\/llms\.txt\)/);
  assert.match(body, /## Work[\s\S]*## Writing/);

  const alternate = await request("/index.md");
  assertMarkdown(alternate, 200);
  assert.equal(await alternate.text(), body);

  const html = await request("/");
  assert.equal(html.status, 200);
  assert.match(html.headers.get("content-type"), /^text\/html/);
  assert.match(html.headers.get("cache-control"), /\bno-store\b/);
  assert.match(html.headers.get("link"), /<\/index\.md>; rel="alternate"; type="text\/markdown"/);
  const markup = await html.text();
  assert.match(markup, /<html lang="en"/);
  assert.match(markup, /rel="canonical" href="https:\/\/www\.beebombshell\.com\/?"/);
  assert.match(markup, /property="og:type" content="website"/);
  const image = markup.match(/property="og:image" content="([^"]+)"/);
  assert.ok(image);
  assert.ok([canonical, new URL(origin).origin].includes(new URL(image[1]).origin));
  const imageResponse = await request(new URL(image[1]).pathname + new URL(image[1]).search);
  assert.equal(imageResponse.status, 200);
  assert.match(imageResponse.headers.get("content-type"), /^image\//);
});

test("Accept weights, exclusions, ties, and HEAD are honored", async () => {
  assertMarkdown(await request("/", "text/html, text/markdown"), 200);
  assertMarkdown(await request("/", "text/markdown", { method: "HEAD" }), 200);
  for (const accept of ["*/*", "text/html, text/markdown;q=0", "text/html;q=0.9, text/markdown;q=0.5"]) {
    const response = await request("/", accept);
    assert.match(response.headers.get("content-type"), /^text\/html/);
    await response.body.cancel();
  }
  assert.equal((await request("/", "application/json")).status, 406);
});

test("unmatched URLs and unknown content slugs return real Markdown 404s", async () => {
  for (const path of ["/__ora-404-probe-7etk1wyf", "/work/__missing__", "/writing/__missing__"]) {
    const response = await request(path, "text/markdown");
    assertMarkdown(response, 404);
    const body = await response.text();
    assert.match(body, /^# 404/);
    assert.match(body, /\n\n[^\n]{20,}\n\n/);
    assert.ok(body.includes(`(${canonical}/llms.txt)`));
  }
  const html = await request("/__ora-404-probe-7etk1wyf");
  assert.equal(html.status, 404);
  assert.match(html.headers.get("content-type"), /^text\/html/);
});

test("trust pages and machine-readable discovery files are readable", async () => {
  const index = await request("/llms.txt", "text/markdown");
  assert.equal(index.status, 200);
  assert.match(index.headers.get("content-type"), /^text\/plain/);
  const instructions = await index.text();
  assert.match(instructions, /^# [^\n]+\n\n> /);
  assert.match(instructions, /### When to use this[\s\S]+Accept: text\/markdown/);
  const full = await request("/llms-full.txt");
  assert.equal(full.status, 200);
  assert.match(full.headers.get("content-type"), /^text\/plain/);
  assert.match(await full.text(), /## Projects/);

  const response = await request("/sitemap.xml");
  assert.equal(response.status, 200);
  const sitemap = await response.text();
  const robots = await request("/robots.txt");
  assert.equal(robots.status, 200);
  assert.ok((await robots.text()).includes(`Sitemap: ${canonical}/sitemap.xml`));

  for (const path of ["/about", "/contact", "/privacy"]) {
    assert.ok(instructions.includes(`(${canonical}${path})`));
    assert.ok(sitemap.includes(`<loc>${canonical}${path}</loc>`));
    const page = await request(path);
    assert.equal(page.status, 200);
    const html = await page.text();
    assert.ok(html.includes(`rel="canonical" href="${canonical}${path}"`));
    const paragraphs = [...html.matchAll(/<p(?:\s[^>]*)?>(.*?)<\/p>/gs)];
    const text = paragraphs.map((match) => match[1].replace(/<[^>]+>/g, "")).join(" ");
    assert.ok(text.trim().length >= 500, `${path} has ${text.length} characters of prose`);
  }

  for (const section of ["work", "writing"]) {
    const detail = instructions.match(new RegExp(`/${section}/([^\\s)]+)`));
    if (!detail) continue;
    const response = await request(detail[0], "text/markdown");
    assertMarkdown(response, 200);
    assert.match(await response.text(), /^# .+\n/);
  }
});
