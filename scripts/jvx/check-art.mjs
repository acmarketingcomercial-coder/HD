// Valida manifestos v2 em assets/jvx/art/<pasta>/manifest.json: arquivos existem, PNG com alpha, tamanho declarado confere.
import fs from 'node:fs'; import path from 'node:path';
const root = path.join(process.cwd(), 'assets/jvx/art'); let errs = 0, warns = 0, found = 0;
const info = (f) => { const b = fs.readFileSync(f); return b.toString('ascii', 1, 4) === 'PNG' ? {w: b.readUInt32BE(16), h: b.readUInt32BE(20), ct: b[25]} : null; };
const chk = (dir, f, size, tag) => {
  const p = path.join(dir, f); if (!fs.existsSync(p)) { console.log('FALTA', tag, f); errs++; return; }
  const i = info(p); if (!i) { console.log('NAO-PNG', tag, f); errs++; return; }
  if (i.ct !== 6 && i.ct !== 4) { console.log('SEM-ALPHA', tag, f); errs++; }
  if (size && (i.w !== size[0] || i.h !== size[1])) { console.log('TAMANHO', tag, f, `${i.w}x${i.h} != ${size}`); errs++; }
};
for (const d of fs.existsSync(root) ? fs.readdirSync(root) : []) {
  const dir = path.join(root, d), mf = path.join(dir, 'manifest.json'); if (d.startsWith('_') || !fs.existsSync(mf)) continue; found++;
  const m = JSON.parse(fs.readFileSync(mf, 'utf8'));
  for (const [name, p] of Object.entries(m.poses ?? {})) {
    chk(dir, p.file, p.size, name);
    for (const o of p.overlays ?? []) for (const f of o.file ? [o.file] : Object.values(o.variants ?? {})) chk(dir, f, o.size, `${name}/${o.id}`);
    if (p.expressions) for (const f of Object.values(p.expressions.files)) chk(dir, f, p.expressions.size, `${name}/expr`);
    if (p.speaks) { const mo = (p.overlays ?? []).find((o) => o.role === 'mouth'); const miss = ['rest','A','E','O','MBP','sorriso'].filter((v) => !mo?.variants?.[v]); if (miss.length) { console.log('AVISO bocas minimas ausentes em', name, miss.join(',')); warns++; } }
  }
}
console.log(found ? `${found} manifesto(s), ${errs} erro(s), ${warns} aviso(s)` : 'Nenhuma arte importada ainda (aguardando arte).');
process.exit(errs ? 1 : 0);
