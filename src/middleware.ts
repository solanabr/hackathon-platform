import {
  CLOSED_PAGE_HEADERS,
  closedPageHtml,
  privacyPageHtml,
  termsPageHtml,
} from "@/lib/closed-page";
import type { NextRequest } from "next/server";

const closed = closedPageHtml();
const pages = new Map([
  ["/privacidade", privacyPageHtml()],
  ["/termos", termsPageHtml()],
]);

export function middleware(request: NextRequest) {
  const html = pages.get(request.nextUrl.pathname.replace(/\/+$/, "")) ?? closed;
  return new Response(request.method === "HEAD" ? null : html, {
    status: 200,
    headers: CLOSED_PAGE_HEADERS,
  });
}

export const config = {
  matcher: ["/((?!favicon.ico|brand/).*)"],
};
