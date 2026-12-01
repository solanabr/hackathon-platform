export const CLOSED_PAGE_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "public, max-age=300",
} as const;

// emerald-deep, not emerald, for links: plain emerald is under 4.5:1 on the cream card.
const STYLE = `*{box-sizing:border-box}
html{color-scheme:light}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px 16px;background:#f7eacb;color:#1b231d;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;line-height:1.5}
main{width:100%;max-width:34rem;padding:32px 28px;background:#fffdf6;border:2px solid #1b231d;border-radius:16px;box-shadow:6px 6px 0 rgb(27 35 29 / 0.18)}
h1{margin:0 0 12px;font-size:clamp(1.5rem,5vw,2rem);line-height:1.15}
p{margin:0 0 20px}
a{color:#00703d;font-weight:600;text-underline-offset:3px}
a:hover{text-decoration-thickness:2px}
footer{font-size:0.875rem;color:#5a6a5b}
.doc{max-width:48rem}
.doc h1{margin:0}
.doc h2{margin:32px 0 0;font-size:1.25rem;line-height:1.3}
.doc p{margin:12px 0 0}
.doc ul{margin:12px 0 0;padding-left:20px}
.doc li+li{margin-top:8px}
.doc .muted{color:#5a6a5b;font-size:0.875rem}
.doc .updated{margin-top:8px}
.doc .see-also{margin-top:32px}`;

type FooterLink = readonly [href: string, label: string];

const POLICY_LINKS: readonly FooterLink[] = [
  ["/privacidade", "Privacidade"],
  ["/termos", "Termos"],
];

function page(title: string, main: string, links: readonly FooterLink[]): string {
  const footer = links.map(([href, label]) => `<a href="${href}">${label}</a>`).join(" · ");
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${title}</title>
<style>
${STYLE}
</style>
</head>
<body>
${main}
<footer>${footer}</footer>
</body>
</html>
`;
}

const CLOSED_TITLE = "O Hackathon da Superteam Brasil foi encerrado";

export function closedPageHtml(): string {
  return page(
    CLOSED_TITLE,
    `<main>
<h1>${CLOSED_TITLE}</h1>
<p>Inscrições, times e envios desta plataforma estão encerrados. Obrigado a todo mundo que participou.</p>
<a href="https://member.superteam.com.br">Entrar no portal de membros da Superteam Brasil</a>
</main>`,
    POLICY_LINKS,
  );
}

const DOC_LINKS: readonly FooterLink[] = [["/", "Início"], ...POLICY_LINKS];

// Copied word for word from src/app/(public)/privacidade/page.tsx; a test compares the two.
export function privacyPageHtml(): string {
  return page(
    "Política de Privacidade · Superteam Brasil",
    `<main class="doc">
<article>
<h1>Política de Privacidade</h1>
<p class="muted updated">Última atualização: 30 de agosto de 2026</p>
<section>
<h2>Quem somos</h2>
<p>Esta é a plataforma de hackathons da Superteam Brasil (hackathon.superteam.com.br). Ela existe para você participar de edições de hackathon: criar conta, se inscrever, montar time e submeter projeto. Para falar com a gente sobre seus dados, escreva para <a href="mailto:contato@superteam.com.br">contato@superteam.com.br</a>.</p>
</section>
<section>
<h2>O que coletamos</h2>
<ul>
<li><strong>Conta:</strong> nome, e-mail e foto (via login com GitHub ou Google), além do que você adicionar ao perfil — headline, bio, links de GitHub, X/Twitter, LinkedIn e Telegram.</li>
<li><strong>Participação:</strong> inscrição em edições, aceite do regulamento, time, candidaturas e convites de time, e o conteúdo do projeto que seu time submete.</li>
<li><strong>Uso da plataforma:</strong> eventos de navegação (páginas visitadas, cliques e uma gravação da navegação, com todos os campos de formulário mascarados) via PostHog e, pelo Google Tag Manager, medição de campanhas do Google Analytics e Google Ads — somente se você aceitar no aviso de cookies — e relatórios de erro via Sentry, sem dados pessoais além do necessário para diagnosticar a falha.</li>
</ul>
</section>
<section>
<h2>O que fica visível para outras pessoas</h2>
<ul>
<li>Seu <strong>perfil público</strong> (nome, foto, headline, bio e links) e os projetos submetidos pelos seus times.</li>
<li>Se você se marcar como <strong>disponível para times</strong> em uma edição, seu perfil e contatos ficam visíveis para os participantes inscritos daquela edição.</li>
<li>Integrantes do seu time veem seu e-mail e o status da sua inscrição na edição.</li>
</ul>
</section>
<section>
<h2>Com quem compartilhamos</h2>
<p>Não vendemos seus dados. Usamos provedores de infraestrutura que processam dados em nosso nome: Supabase (banco de dados e autenticação), Vercel (hospedagem), Resend (e-mails transacionais), PostHog e Google (Tag Manager, Analytics e Ads, para análise de uso e medição de campanhas, servidores nos EUA, apenas com seu consentimento), Sentry (monitoramento de erros) e RD Station (CRM da Superteam Brasil, servidores no Brasil, que recebe nome, e-mail, WhatsApp, as datas do seu cadastro e a origem da campanha pela qual você chegou, para a comunicação sobre o hackathon em que você se inscreveu). Dados de premiação podem ser compartilhados com os organizadores e patrocinadores da edição conforme o regulamento que você aceitou.</p>
</section>
<section>
<h2>Cookies</h2>
<p>Cookies essenciais mantêm sua sessão de login funcionando e não dependem de consentimento. Cookies de análise e de campanhas (PostHog e Google) só são usados se você aceitar no aviso exibido na primeira visita — e você pode mudar de ideia limpando os dados do site no navegador.</p>
</section>
<section>
<h2>Seus direitos (LGPD)</h2>
<p>Nos termos da Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir acesso, correção, portabilidade ou exclusão dos seus dados, além de revogar consentimentos. É só escrever para <a href="mailto:contato@superteam.com.br">contato@superteam.com.br</a>. A exclusão da conta remove seu perfil; conteúdos coletivos do time (como projetos submetidos) podem ser mantidos de forma desvinculada de você quando a edição exigir.</p>
</section>
<section>
<h2>Retenção</h2>
<p>Mantemos os dados enquanto sua conta existir ou enquanto forem necessários para a edição (por exemplo, resultados e premiação). Depois disso, excluímos ou anonimizamos.</p>
</section>
<p class="muted see-also">Veja também os <a href="/termos">Termos de Uso</a>.</p>
</article>
</main>`,
    DOC_LINKS,
  );
}

// Copied word for word from src/app/(public)/termos/page.tsx; a test compares the two.
export function termsPageHtml(): string {
  return page(
    "Termos de Uso · Superteam Brasil",
    `<main class="doc">
<article>
<h1>Termos de Uso</h1>
<p class="muted updated">Última atualização: 30 de agosto de 2026</p>
<section>
<h2>A plataforma</h2>
<p>A plataforma de hackathons da Superteam Brasil permite criar conta, se inscrever em edições, formar times e submeter projetos. Ao usar a plataforma você concorda com estes termos e com a <a href="/privacidade">Política de Privacidade</a>.</p>
</section>
<section>
<h2>Regulamento de cada edição</h2>
<p>Cada hackathon tem seu próprio regulamento — prazos, critérios de avaliação, premiação e regras de participação. O regulamento da edição, aceito no momento da inscrição, prevalece sobre estes termos no que for específico daquela edição.</p>
</section>
<section>
<h2>Sua conta e seu conteúdo</h2>
<ul>
<li>Você é responsável pelo que publica: perfil, descrições de time e projetos.</li>
<li>O projeto submetido pertence ao seu time. Ao submeter, você autoriza a Superteam Brasil a exibi-lo na plataforma e em divulgações da edição.</li>
<li>Não publique conteúdo ilegal, ofensivo ou que viole direitos de terceiros. Contas que fizerem isso podem ser removidas, e a organização pode desclassificar times que violem o regulamento.</li>
</ul>
</section>
<section>
<h2>Formação de times</h2>
<p>O mural de formação de times exibe, para participantes inscritos na edição, os perfis de quem se marcar como disponível e as vagas que os times anunciarem. Use os contatos exibidos apenas para tratar da participação no hackathon.</p>
</section>
<section>
<h2>Garantias e responsabilidade</h2>
<p>A plataforma é fornecida como está, sem garantia de disponibilidade contínua. Fazemos o possível para manter tudo no ar durante as edições, mas não respondemos por perdas decorrentes de indisponibilidade, falhas de terceiros ou uso indevido da plataforma.</p>
</section>
<section>
<h2>Contato</h2>
<p>Dúvidas sobre estes termos: <a href="mailto:contato@superteam.com.br">contato@superteam.com.br</a>.</p>
</section>
</article>
</main>`,
    DOC_LINKS,
  );
}
