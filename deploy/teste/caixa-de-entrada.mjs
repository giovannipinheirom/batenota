// Caixa de entrada só para teste local: recebe os e-mails do sistema e mostra em http://localhost:8025.
// Nada sai do computador. Não use em produção.
import { createServer } from 'node:http';

const emails = [];
const escape = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const page = () => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="5">
<title>Caixa de entrada de teste</title><style>
body{margin:0;background:#eef0fb;color:#11153b;font:16px/1.5 system-ui,sans-serif}main{max-width:720px;margin:auto;padding:32px 16px}
h1{font-size:28px;margin:0 0 4px}article{background:#fff;border:1px solid #d9ddf2;border-radius:12px;margin:20px 0;overflow:hidden}
header{padding:16px}h2{font-size:17px;margin:0}p{margin:0;color:#3a4068}iframe{display:block;width:100%;height:460px;border:0;border-top:1px solid #d9ddf2}
</style></head><body><main><h1>Caixa de entrada de teste</h1><p>Os e-mails do sistema aparecem aqui. A página se atualiza sozinha.</p>
${emails.length === 0 ? '<article><header>Nenhum e-mail ainda.</header></article>' : ''}
${emails
  .map(
    (email) => `<article><header><h2>${escape(email.subject)}</h2><p>Para ${escape([email.to].flat().join(', '))}, às ${email.at}${
      email.attachments?.length ? `. Anexos: ${escape(email.attachments.map((file) => file.filename).join(', '))}` : ''
    }</p></header><iframe sandbox title="Conteúdo do e-mail" srcdoc="${escape(email.html ?? email.text)}"></iframe></article>`,
  )
  .join('')}</main></body></html>`;

createServer(async (request, response) => {
  if (request.method === 'POST' && request.url === '/emails') {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    try {
      const at = new Date().toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo' });
      emails.unshift({ ...JSON.parse(Buffer.concat(chunks).toString('utf8')), at });
      emails.length = Math.min(emails.length, 30);
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ id: `local-${Date.now()}` }));
    } catch {
      response.writeHead(400).end();
    }
    return;
  }
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
  response.end(page());
}).listen(8025, '0.0.0.0', () => console.log('Caixa de entrada em http://localhost:8025'));
