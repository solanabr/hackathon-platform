import { NextRequest } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { CLOSED_PAGE_HEADERS, closedPageHtml } from "@/lib/closed-page";
import { config, middleware } from "@/middleware";

describe("closedPageHtml", () => {
  const html = closedPageHtml();

  it("asks search engines not to index the page", () => {
    expect(html).toContain('<meta name="robots" content="noindex">');
  });

  it("is a pt-BR page that fits a phone screen", () => {
    expect(html).toContain('<html lang="pt-BR">');
    expect(html).toContain('<meta name="viewport" content="width=device-width, initial-scale=1">');
  });

  it("shows the closing title and links to Superteam Brasil", () => {
    expect(html).toContain("<h1>O Hackathon da Superteam Brasil foi encerrado</h1>");
    expect(html).toContain('<a href="https://superteam.com.br">Conheça a Superteam Brasil</a>');
  });

  it("runs no script and loads nothing from another address", () => {
    expect(html).not.toMatch(/<script/i);
    expect(html).not.toMatch(/<link\b|<img\b|<iframe\b|\bsrc=|url\(|@import/i);
  });
});

describe("middleware", () => {
  it.each(["GET", "POST", "PUT", "PATCH", "DELETE"])("answers %s with the closed page", async (method) => {
    const request = new NextRequest("http://localhost/h/some-edition/submit", {
      method,
      headers: { "next-action": "0123456789abcdef" },
    });
    const response = middleware(request);
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe(CLOSED_PAGE_HEADERS["Content-Type"]);
    expect(response.headers.get("cache-control")).toBe(CLOSED_PAGE_HEADERS["Cache-Control"]);
    expect(await response.text()).toBe(closedPageHtml());
  });

  it("answers HEAD with the headers and no body", async () => {
    const response = middleware(new NextRequest("http://localhost/", { method: "HEAD" }));
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe(CLOSED_PAGE_HEADERS["Content-Type"]);
    expect(response.body).toBeNull();
  });

  it.each([
    "/",
    "/auth",
    "/auth/callback?code=x",
    "/admin/h/some-edition",
    "/relay-hx9/e/",
    "/relay-hx9/static/array.js",
    "/sentry-tunnel",
    "/_next/static/chunks/main.js",
    "/brand/logo.svg",
    "/icon.png",
  ])("runs for %s", (url) => {
    expect(unstable_doesMiddlewareMatch({ config, url })).toBe(true);
  });

  it("leaves favicon.ico alone", () => {
    expect(unstable_doesMiddlewareMatch({ config, url: "/favicon.ico" })).toBe(false);
  });
});
