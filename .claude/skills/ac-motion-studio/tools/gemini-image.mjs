#!/usr/bin/env node
// AC Motion Studio — cliente mínimo Gemini (SOMENTE geração/edição de imagem). Sem dependências; usa curl.
// Auth: (1) Segredos de Rede (proxy injeta x-goog-api-key; nada a configurar) ou (2) GEMINI_API_KEY/GOOGLE_API_KEY no ambiente.
// Uso: gemini-image.mjs models | gemini-image.mjs generate <job.json> [--dry-run]
// Política: NÃO usar para raciocínio/código/pesquisa/transcrição. Orçamento e nº de requisições em ledger local (gitignored).
import {readFileSync, writeFileSync, existsSync, mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {dirname, resolve} from 'node:path';
const HOST = 'https://generativelanguage.googleapis.com/v1beta';
// Tabela de custo ESTIMADA (fontes secundárias, jan–jun/2026; confirmar em ai.google.dev/gemini-api/docs/pricing). USD por imagem de saída.
const RATE = {'gemini-3-pro-image': {'1K': 0.134, '2K': 0.134, '4K': 0.24}, default: {'1K': 0.134, '2K': 0.134, '4K': 0.24}};
const INPUT_IMG_USD = 0.0011;
const BLOCK = [/brand/i, /logo/i, /reference/i, /audio/i, /\.mp3$/i, /\.wav$/i, /\.env/i];
const [cmd, arg, ...rest] = process.argv.slice(2);
const dry = rest.includes('--dry-run') || arg === '--dry-run';
const die = (m, c = 1) => { console.error('ERRO:', m); process.exit(c); };
const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || null;

function curl(method, path, body) {
  // chave (se houver) vai por stdin (--config -), nunca em argv/log
  const args = ['-sS', '-m', '180', '-X', method, HOST + path, '-H', 'Content-Type: application/json', '-w', '\n%{http_code}', '--config', '-'];
  if (body) args.push('--data-binary', '@-');
  // curl lê config de stdin; para corpo grande usamos arquivo temporário
  let cfg = key ? `header = "x-goog-api-key: ${key}"\n` : '';
  let tmp = null;
  if (body) { tmp = resolve(process.env.TMPDIR || '/tmp', `acms-body-${process.pid}.json`); writeFileSync(tmp, body); args.splice(args.indexOf('--data-binary') + 1, 1, '@' + tmp); }
  const r = spawnSync('curl', args, {input: cfg, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024});
  if (tmp) try { writeFileSync(tmp, ''); } catch {}
  if (r.error || r.status !== 0) return {status: 0, text: r.stderr || String(r.error), transport: true};
  const i = r.stdout.lastIndexOf('\n'); return {status: Number(r.stdout.slice(i + 1)), text: r.stdout.slice(0, i)};
}
const imgInfo = (b) => {
  if (b.slice(1, 4).toString() === 'PNG') return {fmt: 'png', w: b.readUInt32BE(16), h: b.readUInt32BE(20), alpha: b[25] === 6 || b[25] === 4};
  if (b[0] === 0xff && b[1] === 0xd8) { for (let i = 2; i < b.length;) { if (b[i] !== 0xff) { i++; continue; } const m = b[i + 1]; if (m >= 0xc0 && m <= 0xc3) return {fmt: 'jpeg', h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7), alpha: false}; i += 2 + b.readUInt16BE(i + 2); } }
  return null;
};
const sha = (b) => createHash('sha256').update(b).digest('hex');

if (cmd === 'models') {
  const r = curl('GET', '/models?pageSize=200');
  console.log('HTTP', r.status);
  if (r.status !== 200) die(`falha (${r.status}): ${r.text.slice(0, 300)}`);
  for (const m of JSON.parse(r.text).models) if (/image|banana/i.test(m.name)) console.log(m.name, '|', m.displayName, '|', (m.supportedGenerationMethods || []).join(','));
} else if (cmd === 'generate') {
  const jobPath = resolve(arg ?? ''); if (!existsSync(jobPath)) die('job.json não encontrado');
  const job = JSON.parse(readFileSync(jobPath, 'utf8'));
  const {model = 'gemini-3-pro-image', imageSize = '2K', aspectRatio = '2:3', images = [], out} = job;
  const prompt = job.prompt ?? readFileSync(resolve(job.prompt_file), 'utf8');
  if (!out || !prompt) die('job precisa de prompt/prompt_file e out');
  for (const p of images) if (BLOCK.some((re) => re.test(p))) die(`imagem bloqueada pela política (marca/referência/áudio): ${p}`);
  const ledgerPath = resolve(job.ledger ?? 'assets/jvx/art/_raw/ledger.json');
  const L = existsSync(ledgerPath) ? JSON.parse(readFileSync(ledgerPath, 'utf8')) : {budget: {maxUsd: job.maxUsd, maxRequests: job.maxRequests}, spentEstimateUsd: 0, requests: []};
  if (!L.budget.maxUsd || !L.budget.maxRequests) die('defina maxUsd e maxRequests no job (autorizados pelo humano)');
  const rate = (RATE[model] ?? RATE.default)[imageSize] ?? 0.24;
  const est = rate + images.length * INPUT_IMG_USD;
  if (L.requests.some((q) => q.status === 'uncertain')) die('há requisição anterior com cobrança incerta; resolva manualmente antes de nova chamada');
  if (L.requests.length >= L.budget.maxRequests) die(`limite de requisições atingido (${L.budget.maxRequests})`);
  if (L.spentEstimateUsd + est > L.budget.maxUsd) die(`orçamento estimado excederia US$ ${L.budget.maxUsd}`);
  const parts = [{text: prompt}];
  for (const p of images) { const b = readFileSync(resolve(p)); parts.push({inlineData: {mimeType: imgInfo(b)?.fmt === 'jpeg' ? 'image/jpeg' : 'image/png', data: b.toString('base64')}}); }
  const body = JSON.stringify({contents: [{role: 'user', parts}], generationConfig: {responseModalities: ['IMAGE'], imageConfig: {aspectRatio, imageSize}}});
  console.log(`[${dry ? 'DRY-RUN' : 'LIVE'}] modelo=${model} tamanho=${imageSize} aspect=${aspectRatio} entradas=${images.length} corpo=${(body.length / 1024).toFixed(0)}KB custo_estimado=US$${est.toFixed(3)} restante_apos=US$${(L.budget.maxUsd - L.spentEstimateUsd - est).toFixed(3)} req=${L.requests.length + 1}/${L.budget.maxRequests}`);
  if (dry) process.exit(0);
  const rec = {id: job.job_id ?? job.id, at: new Date().toISOString(), model, imageSize, aspectRatio, inputs: images.length, estUsd: est, status: 'pending'};
  L.requests.push(rec); L.spentEstimateUsd += est; mkdirSync(dirname(ledgerPath), {recursive: true}); writeFileSync(ledgerPath, JSON.stringify(L, null, 1));
  const r = curl('POST', `/models/${model}:generateContent`, body);
  const save = () => writeFileSync(ledgerPath, JSON.stringify(L, null, 1));
  if (r.transport || r.status >= 500 || r.status === 0) { rec.status = 'uncertain'; rec.error = String(r.text).slice(0, 200); save(); die(`transporte/5xx (${r.status}); cobrança INCERTA, sem retry automático`); }
  if (r.status !== 200) { rec.status = 'rejected'; rec.error = r.text.slice(0, 300); rec.httpStatus = r.status; L.spentEstimateUsd -= est; save(); die(`HTTP ${r.status}: ${r.text.slice(0, 300)}`); }
  const j = JSON.parse(r.text); const cand = j.candidates?.[0]; const ip = cand?.content?.parts?.find((p) => p.inlineData);
  rec.usage = j.usageMetadata ?? null; rec.finishReason = cand?.finishReason ?? null;
  if (!ip) { rec.status = 'no_image'; rec.note = (cand?.content?.parts ?? []).map((p) => p.text).filter(Boolean).join(' ').slice(0, 300) || JSON.stringify(j.promptFeedback ?? {}); save(); die(`resposta sem imagem (provável cobrança): ${rec.note}`); }
  const buf = Buffer.from(ip.inlineData.data, 'base64'); const info = imgInfo(buf);
  if (!info) { rec.status = 'invalid_image'; save(); die('arquivo recebido não é PNG/JPEG válido'); }
  const outFile = info.fmt === 'jpeg' ? out.replace(/\.png$/i, '.jpg') : out; // extensão deve refletir o formato real (a API pode devolver JPEG)
  mkdirSync(dirname(resolve(outFile)), {recursive: true}); writeFileSync(resolve(outFile), buf);
  Object.assign(rec, {status: 'ok', out: outFile, bytes: buf.length, sha256: sha(buf), received: `${info.w}x${info.h}`, format: info.fmt, alpha: info.alpha});
  save(); console.log(JSON.stringify({ok: true, out: outFile, received: rec.received, format: info.fmt, bytes: buf.length, sha256: rec.sha256, usage: rec.usage, gasto_estimado: L.spentEstimateUsd.toFixed(3), restante: (L.budget.maxUsd - L.spentEstimateUsd).toFixed(3), requisicoes: `${L.requests.length}/${L.budget.maxRequests}`}, null, 1));
} else die('uso: models | generate <job.json> [--dry-run]');
