// Gera docs/termos.html e docs/index.html a partir de c/config.js e c/termos.js.
// Rode na raiz do projeto: node ferramentas/gerar-paginas.js
const fs = require("fs");
const path = require("path");
const raiz = path.join(__dirname, "..");
const web = path.join(raiz, "src/main/resources/web/c");
global.window = global;
require(path.join(web, "config.js"));
require(path.join(web, "termos.js"));
const cfg = window.APP_CONFIG;
const T = window.TERMOS(cfg);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const estilo = `<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#0c1322);--ink:light-dark(#0a2540,#e8eefb);--mut:light-dark(#5a6b85,#93a3c0);--pri:light-dark(#0b6bcb,#4c9dff);--sf:light-dark(#eef4ff,#152037)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
header{background:#0b6bcb;color:#fff;padding:28px max(5vw,18px)}header a{color:#fff}
header h1{margin:0;font-size:clamp(26px,5vw,38px);line-height:1.1}header p{margin:6px 0 0;opacity:.9}
main{max-width:760px;margin:0 auto;padding:24px 18px 60px}
nav{display:flex;gap:18px;flex-wrap:wrap;margin:0 0 20px}nav a{color:var(--pri);font-weight:600}
h2{font-size:26px;margin:36px 0 4px}h3{font-size:18px;margin:22px 0 6px}p{margin:0 0 10px}a{color:var(--pri)}
.ver{color:var(--mut);font-size:14px}.card{background:var(--sf);border-radius:16px;padding:18px;margin:16px 0}
</style>`;
const secoes = lst => lst.map(([h, t]) => `<h3>${esc(h)}</h3><p>${t}</p>`).join("\n");
const termos = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Termos de Uso e Política de Privacidade · Trilha Apex</title>${estilo}</head>
<body><header><h1>Termos de Uso e Política de Privacidade</h1><p>Trilha Apex · versão ${esc(T.versao)} · atualizada em ${esc(T.data)}</p></header>
<main><nav><a href="#termos">Termos de Uso</a><a href="#privacidade">Política de Privacidade</a><a href="index.html">Início</a></nav>
<h2 id="termos">Termos de Uso</h2>
${secoes(T.uso)}
<h2 id="privacidade">Política de Privacidade</h2>
${secoes(T.priv)}
</main></body></html>
`;
const inicio = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Trilha Apex</title>${estilo}</head>
<body><header><h1>Trilha Apex</h1><p>Aprenda a programar na Salesforce do zero, em português.</p></header>
<main>
<div class="card"><h3 style="margin-top:0">Baixar o app</h3><p>Android (APK), Windows, macOS e Linux: <a href="https://github.com/doca3dcreativestudio/Trilha.apex/releases">página de downloads</a>.</p></div>
<p>Lições curtas com explicações em palavras simples, exercícios, revisão inteligente, laboratório de código, simulados, missões do dia e a mascote Nuvi.</p>
<nav><a href="termos.html#termos">Termos de Uso</a><a href="termos.html#privacidade">Política de Privacidade</a><a href="${esc(cfg.suporte)}">Suporte</a></nav>
<p class="ver">Trilha Apex é um projeto independente, sem vínculo com a Salesforce, Inc.</p>
</main></body></html>
`;
fs.writeFileSync(path.join(raiz, "docs/termos.html"), termos);
fs.writeFileSync(path.join(raiz, "docs/index.html"), inicio);
console.log("Páginas geradas em docs/");
