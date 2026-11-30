import { CLOSED_PAGE_HEADERS, closedPageHtml } from "@/lib/closed-page";
import type { NextRequest } from "next/server";

const html = closedPageHtml();

export function middleware(request: NextRequest) {
  return new Response(request.method === "HEAD" ? null : html, {
    status: 200,
    headers: CLOSED_PAGE_HEADERS,
  });
}

export const config = {
  matcher: ["/((?!favicon.ico).*)"],
};
