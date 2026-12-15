// Desenho automático do fluxograma (símbolos da ISO 5807) a partir do algoritmo analisado.
import { texto } from './portugol.js';
const CW = 0.158, LH = 0.34, GAP = 0.42; let G = 0.5;
const NB = '\u00a0';
export const quebra = (s, max = 22) => { s = s.replace(/\([^()]{1,14}\)/g, g => g.replace(/ /g, NB)).replace(/ ([-+*/]|div|mod|<=?|>=?|=|<>) (?=[\w.'\u00c0-\u00ff]{1,4}( |$))/g, (g, o) => NB + o + NB); const ps = s.split(' '), r = ['']; for (const p of ps) { const u = r.length - 1; if (r[u] && (r[u] + ' ' + p).length > max) r.push(p); else r[u] += (r[u] ? ' ' : '') + p; } return r; };
function medida(tipo, s) {
  const ls = quebra(s, tipo === 'dec' || tipo === 'caso' ? 20 : 24), tw = Math.max(...ls.map(l => l.length)) * CW, th = ls.length * LH;
  let w = Math.max(1.7, tw + 0.5), h = Math.max(0.68, th + 0.34);
  if (tipo === 'ini' || tipo === 'fim') { w = 1.6; h = 0.6; }
  if (tipo === 'ler') { w = Math.max(1.8, tw + 0.6); h = th + 0.62; }
  if (tipo === 'exibir') { w = Math.max(1.9, tw + 1.1); }
  if (tipo === 'dec' || tipo === 'caso') { h = th * 1.55 + 0.62; w = Math.max(2.3, tw * 1.28 + 1.15); }
  return { ls, w, h };
}
export function desenhar(alg, compacto) {
  G = compacto ? 0.3 : 0.5;
  const nos = [], arestas = []; let nj = 0;
  const med = new Map();
  const M = (tipo, s) => { const k = tipo + '|' + s; if (!med.has(k)) med.set(k, medida(tipo, s)); return med.get(k); };
  const no = (key, tipo, s, x, yTopo, linha) => { const m = M(tipo, s); const n = { key, tipo, ls: m.ls, w: m.w, h: m.h, x, y: yTopo + m.h / 2, linha }; nos.push(n); return n; };
  const junta = (x, y) => { const n = { key: 'j' + (++nj), tipo: 'j', x, y, w: 0.16, h: 0.16, ls: [] }; nos.push(n); return n; };
  const liga = (p, n, pts) => { if (!p) return; arestas.push({ de: p.de, para: n.key, rot: p.rot, txt: p.txt, pts: pts || [[p.x, p.y], ...(p.meio || []), [n.x, n.y - n.h / 2]] }); };
  const cond = c => texto(c.c), listaLer = c => c.vs.map(texto).join(', '), listaEx = c => c.es.map(texto).join(', ');
  const partesPara = c => ({ ini: `${c.v.nome} ← ${texto(c.a)}`, t: `${c.v.nome} <= ${texto(c.b)}`, inc: `${c.v.nome} ← ${c.v.nome} + 1` });
  const simples = c => c.tipo === 'atr' ? ['atr', `${texto(c.alvo)} ← ${texto(c.e)}`] : c.tipo === 'ler' ? ['ler', listaLer(c)] : ['exibir', listaEx(c)];
  const vazio = { L: 0.35, R: 0.35 };
  const bloco = B => (B && B.length) ? B.map(medir).reduce((a, b) => ({ L: Math.max(a.L, b.L), R: Math.max(a.R, b.R) })) : vazio;
  const colV = (dw, m, livre = 0.8) => Math.max(dw / 2 + GAP, m.L + livre), maxi = (a, ...b) => b.reduce((r, q) => ({ L: Math.max(r.L, q.L), R: Math.max(r.R, q.R) }), a);
  function medir(c) {
    if (['atr', 'ler', 'exibir'].includes(c.tipo)) { const m = M(...simples(c)); return { L: m.w / 2, R: m.w / 2 }; }
    if (c.tipo === 'se') { const d = M('dec', cond(c)), v = bloco(c.V), r = { R: colV(d.w, v) + v.R, L: d.w / 2 }; if (c.F?.length) { const f = bloco(c.F); r.L = Math.max(d.w / 2 + GAP, f.R + GAP) + f.L; } return r; }
    if (c.tipo === 'enq') { const d = M('dec', cond(c)), b = bloco(c.B); return { L: d.w / 2, R: colV(d.w, b) + b.R + GAP }; }
    if (c.tipo === 'rep') { const d = M('dec', cond(c)), b = bloco(c.B); return { L: Math.max(d.w / 2, b.L), R: Math.max(d.w / 2, b.R) + GAP }; }
    if (c.tipo === 'para') { const p = partesPara(c), i = M('atr', p.ini), d = M('dec', p.t), n = M('atr', p.inc), b = maxi(bloco(c.B), { L: n.w / 2, R: n.w / 2 }); return { L: Math.max(d.w, i.w) / 2, R: Math.max(i.w / 2, colV(d.w, b) + b.R + GAP) }; }
    if (c.tipo === 'caso') { const t = colunas(c).reduce((s, k) => s + k.m.L + k.m.R + GAP, -GAP); const d = M('caso', texto(c.e)); return { L: Math.max(d.w / 2, t / 2), R: Math.max(d.w / 2, t / 2) }; }
  }
  const colunas = c => [...c.ops.map((o, i) => ({ rot: 'c' + i, txt: o.str ? `'${o.v}'` : String(o.v), B: o.B, m: bloco(o.B) })), { rot: 'c-1', txt: c.F ? 'Senão' : 'outro', B: c.F || [], m: bloco(c.F) }].map(k => ({ ...k, m: { L: Math.max(k.m.L, 0.55), R: Math.max(k.m.R, 0.55) } }));
  function por(B, x, y, p) { for (const c of B || []) [y, p] = um(c, x, y, p); return [y, p]; }
  function um(c, x, y, p) {
    if (['atr', 'ler', 'exibir'].includes(c.tipo)) { const n = no(String(c.id), ...simples(c), x, y + G, c.linha); liga(p, n); return [y + G + n.h, { de: n.key, x, y: n.y + n.h / 2 }]; }
    if (c.tipo === 'se') {
      const d = no(String(c.id), 'dec', cond(c), x, y + G, c.linha); liga(p, d); const v = bloco(c.V), cx = x + colV(d.w, v), y0 = d.y + d.h / 2 - G + 0.22;
      let [yv, pv] = por(c.V, cx, y0, { de: d.key, rot: 'V', txt: 'true', x: x + d.w / 2, y: d.y, meio: [[cx, d.y]] }), yf = y0, pf = { de: d.key, rot: 'F', txt: 'false', x, y: d.y + d.h / 2 };
      if (c.F?.length) { const f = bloco(c.F), cf = x - Math.max(d.w / 2 + GAP, f.R + GAP); [yf, pf] = por(c.F, cf, y0, { de: d.key, rot: 'F', txt: 'false', x: x - d.w / 2, y: d.y, meio: [[cf, d.y]] }); }
      const j = junta(x, Math.max(yv, yf, d.y + d.h / 2) + 0.42);
      liga(pv, j, [[pv.x, pv.y], ...(pv.meio || []), [pv.meio ? pv.meio.at(-1)[0] : pv.x, j.y], [x + 0.08, j.y]]);
      liga(pf, j, c.F?.length ? [[pf.x, pf.y], ...(pf.meio || []), [pf.meio ? pf.meio.at(-1)[0] : pf.x, j.y], [x - 0.08, j.y]] : [[x, pf.y], [x, j.y - 0.08]]);
      return [j.y + 0.08, { de: j.key, x, y: j.y + 0.08 }];
    }
    const volta = (p, j, xr, yb) => arestas.push({ de: p.de, para: j.key, rot: p.rot, txt: p.txt, pts: [[p.x, p.y], ...(p.meio || []), ...(p.lado ? [] : [[p.meio ? p.meio.at(-1)[0] : p.x, yb]]), [xr, p.lado ? p.y : yb], [xr, j.y], [j.x + 0.08, j.y]], volta: true });
    if (c.tipo === 'enq' || c.tipo === 'para') {
      let t = c.tipo === 'enq' ? cond(c) : '', corpo = c.B; const P = c.tipo === 'para' && partesPara(c);
      if (P) { t = P.t; const n = no(c.id + ':ini', 'atr', P.ini, x, y + G, c.linha); liga(p, n); y = n.y + n.h / 2; p = { de: n.key, x, y }; }
      const j = junta(x, y + G); liga(p, j); const d = no(String(c.id), 'dec', t, x, j.y + 0.4, c.linha); liga({ de: j.key, x, y: j.y + 0.08 }, d);
      let b = bloco(corpo); if (P) { const n = M('atr', P.inc); b = maxi(b, { L: n.w / 2, R: n.w / 2 }); }
      const cx = x + colV(d.w, b); let [yb, pb] = por(corpo, cx, d.y + d.h / 2 - G + 0.22, { de: d.key, rot: 'V', txt: 'true', x: x + d.w / 2, y: d.y, meio: [[cx, d.y]] });
      if (P) { const n = no(c.id + ':inc', 'atr', P.inc, cx, yb + G, c.lz); liga(pb, n); yb = n.y + n.h / 2; pb = { de: n.key, x: cx, y: yb }; }
      yb += 0.3; volta(pb, j, cx + b.R + GAP, yb); return [Math.max(yb, d.y + d.h / 2) - 0.1, { de: d.key, rot: 'F', txt: 'false', x, y: d.y + d.h / 2 }];
    }
    if (c.tipo === 'rep') {
      const j = junta(x, y + G); liga(p, j); const b = bloco(c.B); let [yb, pb] = por(c.B, x, j.y + 0.08 - 0.12, { de: j.key, x, y: j.y + 0.08 });
      const d = no(String(c.id), 'dec', cond(c), x, yb + G, c.la); liga(pb, d); volta({ de: d.key, rot: 'F', txt: 'false', x: x + d.w / 2, y: d.y, lado: 1 }, j, x + Math.max(d.w / 2, b.R) + GAP);
      return [d.y + d.h / 2, { de: d.key, rot: 'V', txt: 'true', x, y: d.y + d.h / 2 }];
    }
    if (c.tipo === 'caso') {
      const d = no(String(c.id), 'caso', texto(c.e), x, y + G, c.linha); liga(p, d); const cs = colunas(c), tot = cs.reduce((s, k) => s + k.m.L + k.m.R + GAP, -GAP), yb = d.y + d.h / 2 + 0.3; let cx = x - tot / 2, fimY = yb; const ps = [];
      for (const k of cs) { const xc = cx + k.m.L; const [yk, pk] = por(k.B, xc, yb + 0.05, { de: d.key, rot: k.rot, txt: k.txt, x, y: d.y + d.h / 2, meio: [[x, yb], [xc, yb]] }); ps.push([pk, xc]); fimY = Math.max(fimY, yk); cx = xc + k.m.R + GAP; }
      const j = junta(x, fimY + 0.5); ps.forEach(([pk, xc]) => liga(pk, j, [[pk.x, pk.y], ...(pk.meio || []), [xc, j.y], [x + Math.sign(xc - x) * 0.08, j.y]])); return [j.y + 0.08, { de: j.key, x, y: j.y + 0.08 }];
    }
  }
  const i = no('ini', 'ini', 'Início', 0, 0, alg.li); const [y, p] = por(alg.corpo, 0, i.h, { de: 'ini', x: 0, y: i.h });
  const f = no('fim', 'fim', 'Fim', 0, y + G, alg.lf); liga(p, f);
  let x0 = 1e9, x1 = -1e9; nos.forEach(n => { x0 = Math.min(x0, n.x - n.w / 2); x1 = Math.max(x1, n.x + n.w / 2); }); arestas.forEach(a => a.pts.forEach(([x]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }));
  return { nos, arestas, x0, x1, y1: f.y + f.h / 2, porChave: Object.fromEntries(nos.map(n => [n.key, n])) };
}
// Caminho de um símbolo até o próximo, seguindo as setas (usado pela bolinha)
export function caminho(D, de, rot, ate) {
  const pts = []; let k = de, primeira = true, guarda = 0;
  while (guarda++ < 60) { const a = D.arestas.find(e => e.de === k && (!primeira || !e.rot || e.rot === rot)); if (!a) break; pts.push(...a.pts); k = a.para; primeira = false; if (k === ate || !k.startsWith('j')) break; }
  return k === ate ? pts : null;
}
export const chaveEvento = ev => ev.parte ? `${ev.no}:${ev.parte}` : String(ev.no);
export const CORES = { ini:'#16a34a', fim:'#16a34a', ler:'#d97706', atr:'#2563eb', exibir:'#db2777', dec:'#7c3aed', caso:'#7c3aed', j:'#94a3b8' };
export function contorno(n) { // pontos do símbolo, centrados em 0,0 (y para baixo)
  const w = n.w / 2, h = n.h / 2;
  if (n.tipo === 'ler') return [[-w, -h + 0.28], [w, -h], [w, h], [-w, h]];
  if (n.tipo === 'dec' || n.tipo === 'caso') return [[0, -h], [w, 0], [0, h], [-w, 0]];
  const arco = (cx, cy, rx, ry, a, b, k = 12) => Array.from({ length: k + 1 }, (_, i) => { const t = a + (b - a) * i / k; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; });
  if (n.tipo === 'ini' || n.tipo === 'fim') return [...arco(w - h, 0, h, h, -Math.PI / 2, Math.PI / 2), ...arco(-w + h, 0, h, h, Math.PI / 2, Math.PI * 1.5)];
  if (n.tipo === 'exibir') return [[-w + 0.42, -h], ...arco(w - 0.3, 0, 0.3, h, -Math.PI / 2, Math.PI / 2), [-w + 0.42, h], [-w, 0]];
  if (n.tipo === 'j') return arco(0, 0, 0.08, 0.08, 0, Math.PI * 2);
  return [[-w, -h], [w, -h], [w, h], [-w, h]];
}
export function svg(D, { escuro = false, px = 60, pad = 0.25 } = {}) {
  const tinta = escuro ? '#CBD5E1' : '#334155', W = D.x1 - D.x0 + pad * 2 + 0.1, H = D.y1 + pad * 2, f = v => v.toFixed(3); const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let o = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(W * px)}" height="${Math.round(H * px)}" viewBox="${f(D.x0 - pad)} ${f(-pad)} ${f(W)} ${f(H)}"><defs><marker id="s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0,0L10,5L0,10z" fill="${tinta}"/></marker></defs>`;
  for (const a of D.arestas) { o += `<polyline points="${a.pts.map(p => p.map(f).join(',')).join(' ')}" fill="none" stroke="${tinta}" stroke-width="0.035" stroke-linejoin="round" ${a.para.startsWith('j') && !a.volta ? '' : 'marker-end="url(#s)"'}/>`; }
  for (const a of D.arestas) if (a.txt) { const [p, q] = a.pts; const caso = a.rot[0] === 'c'; const vert = Math.abs(p[0] - q[0]) < 0.01; let x = vert ? p[0] + 0.1 : p[0] + Math.sign(q[0] - p[0]) * 0.08, y = vert ? p[1] + 0.24 : p[1] - 0.09, an = vert ? 'start' : q[0] > p[0] ? 'start' : 'end'; if (caso) { const c = a.pts[2] || q; x = c[0] + 0.08; y = c[1] + 0.27; an = 'start'; }
    o += `<text x="${f(x)}" y="${f(y)}" font-family="Fira Code,monospace" font-size="0.21" font-weight="600" fill="${a.rot === 'V' ? '#16a34a' : a.rot === 'F' ? '#dc2626' : '#7c3aed'}" text-anchor="${an}">${esc(a.txt)}</text>`; }
  for (const n of D.nos) { const c = CORES[n.tipo], pts = contorno(n).map(p => `${f(p[0] + n.x)},${f(p[1] + n.y)}`).join(' ');
    o += `<polygon points="${pts}" fill="${n.tipo === 'j' ? tinta : escuro ? c : c + '1c'}" stroke="${escuro ? '#ffffff55' : c}" stroke-width="0.045" stroke-linejoin="round"/>`;
    const dy = n.tipo === 'ler' ? 0.1 : 0; n.ls.forEach((l, i) => { o += `<text x="${f(n.x)}" y="${f(n.y + dy + (i - (n.ls.length - 1) / 2) * LH + 0.085)}" font-family="Fira Code,monospace" font-size="0.25" font-weight="500" fill="${escuro ? '#fff' : '#0F172A'}" text-anchor="middle" xml:space="preserve">${esc(l.replace(/<=/g, '≤').replace(/>=/g, '≥').replace(/<>/g, '≠'))}</text>`; }); }
  return o + '</svg>';
}
