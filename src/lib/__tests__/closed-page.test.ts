import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextRequest } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import PrivacidadePage from "@/app/(public)/privacidade/page";
import TermosPage from "@/app/(public)/termos/page";
import {
  CLOSED_PAGE_HEADERS,
  closedPageHtml,
  privacyPageHtml,
  termsPageHtml,
} from "@/lib/closed-page";
import { config, middleware } from "@/middleware";

const PRIVACY_SENTENCE = "Não vendemos seus dados.";
const TERMS_SENTENCE = "O projeto submetido pertence ao seu time.";

const STATIC_PAGES = [
  ["closed", closedPageHtml()],
  ["privacy", privacyPageHtml()],
  ["terms", termsPageHtml()],
] as const;

function article(html: string): string {
  const match = html.match(/<article\b[^>]*>([\s\S]*)<\/article>/);
  if (!match) throw new Error("no <article> in the page");
  return match[1];
}

function text(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

const outline = (html: string) => [...html.matchAll(/<(h1|h2|p|ul|li|strong|a)\b/g)].map((m) => m[1]);
const hrefs = (html: string) => [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]);

describe.each(STATIC_PAGES)("the static %s page", (_name, html) => {
  it("asks search engines not to index it", () => {
    expect(html).toContain('<meta name="robots" content="noindex">');
  });

  it("is a pt-BR page that fits a phone screen", () => {
    expect(html).toContain('<html lang="pt-BR">');
    expect(html).toContain('<meta name="viewport" content="width=device-width, initial-scale=1">');
  });

  it("runs no script and loads nothing from another address", () => {
    expect(html).not.toMatch(/<script/i);
    expect(html).not.toMatch(/<link\b|<img\b|<iframe\b|\bsrc=|url\(|@import/i);
  });

  it("links only to the two policies, the closed page, mail and the member portal", () => {
    for (const href of hrefs(html)) {
      expect(["/", "/privacidade", "/termos", "mailto:contato@superteam.com.br", "https://member.superteam.com.br"]).toContain(href);
    }
  });
});

describe("closedPageHtml", () => {
  const html = closedPageHtml();

  it("shows the closing title and links to the member portal", () => {
    expect(html).toContain("<h1>O Hackathon da Superteam Brasil foi encerrado</h1>");
    expect(html).toContain('<a href="https://member.superteam.com.br">Entrar no portal de membros da Superteam Brasil</a>');
  });

  it("has a footer that links to the privacy policy and the terms", () => {
    expect(html).toContain('<footer><a href="/privacidade">Privacidade</a> · <a href="/termos">Termos</a></footer>');
  });
});

describe.each([
  ["privacy", privacyPageHtml(), PrivacidadePage, "Política de Privacidade · Superteam Brasil"],
  ["terms", termsPageHtml(), TermosPage, "Termos de Uso · Superteam Brasil"],
] as const)("the static %s page against the page on main", (_name, html, Page, title) => {
  const live = renderToStaticMarkup(React.createElement(Page));

  it("has the same text, word for word", () => {
    expect(text(article(html))).toBe(text(live));
  });

  it("has the same headings, paragraphs, lists, bold and links, in order", () => {
    expect(outline(article(html))).toEqual(outline(live));
  });

  it("has the same link targets", () => {
    expect(hrefs(article(html))).toEqual(hrefs(live));
  });

  it("keeps the site's title", () => {
    expect(html).toContain(`<title>${title}</title>`);
  });

  it("links back to the closed page and to both policies", () => {
    expect(html).toContain('<footer><a href="/">Início</a> · <a href="/privacidade">Privacidade</a> · <a href="/termos">Termos</a></footer>');
  });
});

describe("middleware", () => {
  const request = (url: string, method = "GET", headers: Record<string, string> = {}) =>
    new NextRequest(`http://localhost${url}`, { method, headers });

  it.each(["GET", "POST", "PUT", "PATCH", "DELETE"])("answers %s with the closed page", async (method) => {
    const response = middleware(request("/h/some-edition/submit", method, { "next-action": "0123456789abcdef" }));
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe(CLOSED_PAGE_HEADERS["Content-Type"]);
    expect(response.headers.get("cache-control")).toBe(CLOSED_PAGE_HEADERS["Cache-Control"]);
    expect(await response.text()).toBe(closedPageHtml());
  });

  it.each([
    ["/privacidade", PRIVACY_SENTENCE],
    ["/privacidade/", PRIVACY_SENTENCE],
    ["/termos", TERMS_SENTENCE],
    ["/termos/", TERMS_SENTENCE],
  ])("serves %s as a static policy page", async (path, sentence) => {
    const response = middleware(request(path));
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe(CLOSED_PAGE_HEADERS["Content-Type"]);
    const body = await response.text();
    expect(body).toContain(sentence);
    expect(body).toContain('<meta name="robots" content="noindex">');
    expect(body).not.toMatch(/<script/i);
  });

  it.each(["/privacidade/x", "/termos-de-uso", "/politica", "/"])("answers %s with the closed page", async (path) => {
    expect(await middleware(request(path)).text()).toBe(closedPageHtml());
  });

  it("answers HEAD with the headers and no body", async () => {
    const response = middleware(request("/", "HEAD"));
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe(CLOSED_PAGE_HEADERS["Content-Type"]);
    expect(response.body).toBeNull();
  });

  it.each([
    "/",
    "/privacidade",
    "/termos",
    "/auth",
    "/auth/callback?code=x",
    "/admin/h/some-edition",
    "/relay-hx9/e/",
    "/relay-hx9/static/array.js",
    "/sentry-tunnel",
    "/_next/static/chunks/main.js",
    "/branding",
    "/icon.png",
  ])("runs for %s", (url) => {
    expect(unstable_doesMiddlewareMatch({ config, url })).toBe(true);
  });

  it.each([
    "/favicon.ico",
    "/brand/stbr/logo/horizontal-email.png",
    "/brand/events/solana-light.png",
  ])("leaves %s alone", (url) => {
    expect(unstable_doesMiddlewareMatch({ config, url })).toBe(false);
  });
});
