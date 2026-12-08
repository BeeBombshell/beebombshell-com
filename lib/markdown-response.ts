import { SITE_URL } from "./site";

export function markdownResponse(body: string, status = 200) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Vary": "Accept",
      "Cache-Control": "no-store",
      "Link": '</llms.txt>; rel="describedby"',
    },
  });
}

export function markdownNotFound() {
  return markdownResponse(
    `# 404 — Page not found\n\nThe requested page could not be found on BeeBombshell.\n\nSee the [portfolio index for agents](${SITE_URL}/llms.txt) or the [sitemap](${SITE_URL}/sitemap.xml).\n`,
    404,
  );
}
