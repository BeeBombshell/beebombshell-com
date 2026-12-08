import { NextResponse, type NextRequest } from "next/server";
import { preferredPageType } from "./lib/accept";

const discovery = '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const headers = new Headers(request.headers);
  headers.delete("x-bee-markdown-fallback");

  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next({ request: { headers } });
  }

  if (headers.has("rsc")) return NextResponse.next({ request: { headers } });

  const preferred = preferredPageType(headers.get("accept"));
  const home = pathname === "/";
  const article = /^\/(?:work|writing)\/[^/]+$/.test(pathname);
  if (home && preferred === null) {
    return new NextResponse(null, { status: 406, headers: { Vary: "Accept" } });
  }

  if (preferred === "markdown" && (home || article)) {
    const destination = request.nextUrl.clone();
    destination.pathname = home ? "/index.md" : `/agent-markdown${pathname}`;
    return NextResponse.rewrite(destination);
  }

  if (preferred === "markdown") headers.set("x-bee-markdown-fallback", "1");
  const response = NextResponse.next({ request: { headers } });
  if (home || article) {
    // Next.js supplies its own Vary header on HTML pages.
    response.headers.set("Cache-Control", "private, no-store");
  }
  if (home) response.headers.set("Link", discovery);
  return response;
}

export const config = {
  matcher: ["/((?!_next/).*)"],
};
