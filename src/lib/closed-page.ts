const TITLE = "O Hackathon da Superteam Brasil foi encerrado";

export const CLOSED_PAGE_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "public, max-age=300",
} as const;

// emerald-deep, not emerald, for the link: plain emerald is under 4.5:1 on the cream card.
export function closedPageHtml(): string {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${TITLE}</title>
<style>
*{box-sizing:border-box}
html{color-scheme:light}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:#f7eacb;color:#1b231d;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;line-height:1.5}
main{width:100%;max-width:34rem;padding:32px 28px;background:#fffdf6;border:2px solid #1b231d;border-radius:16px;box-shadow:6px 6px 0 rgb(27 35 29 / 0.18)}
h1{margin:0 0 12px;font-size:clamp(1.5rem,5vw,2rem);line-height:1.15}
p{margin:0 0 20px}
a{color:#00703d;font-weight:600;text-underline-offset:3px}
a:hover{text-decoration-thickness:2px}
</style>
</head>
<body>
<main>
<h1>${TITLE}</h1>
<p>Inscrições, times e envios desta plataforma estão encerrados. Obrigado a todo mundo que participou.</p>
<a href="https://superteam.com.br">Conheça a Superteam Brasil</a>
</main>
</body>
</html>
`;
}
