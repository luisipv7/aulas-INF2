// Cena 3D da Máquina de Portugol: à esquerda o fluxograma, à direita a memória.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CORES, contorno, caminho, chaveEvento } from './layout.js';
import { fmt } from './portugol.js';
const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const suave = t => t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
export function placa(txts, { cor = '#fff', alt = 0.3, fonte = '"Fira Code",Consolas,monospace', peso = 600, linha = 1.3, res = 96, fundo } = {}) {
  const ls = Array.isArray(txts) ? txts : [String(txts)], c = document.createElement('canvas'), g = c.getContext('2d'), f = `${peso} ${res}px ${fonte}`; g.font = f;
  const w = Math.max(...ls.map(l => g.measureText(l).width)) + res * 0.5, h = res * linha * ls.length + res * 0.2; c.width = Math.ceil(w); c.height = Math.ceil(h); g.font = f; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (fundo) { g.fillStyle = fundo; g.beginPath(); g.roundRect(0, 0, c.width, c.height, res * 0.25); g.fill(); }
  g.fillStyle = cor; ls.forEach((l, i) => g.fillText(l, c.width / 2, res * 0.1 + res * linha * (i + 0.53)));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const esc = alt / res;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(c.width * esc, c.height * esc), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.userData.w = c.width * esc; m.renderOrder = 2; return m;
}
const solta = o => o.traverse(x => { x.geometry?.dispose(); if (x.material) { x.material.map?.dispose(); x.material.dispose(); } });
export class Motor { // renderizador + laço de animação, compartilhado por todas as cenas
  constructor(el) {
    this.el = el; this.r = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); this.r.setClearColor(0x081427); el.prepend(this.r.domElement);
    this.tw = new Set(); this.vel = 1; this.parado = false; this.ultimo = performance.now(); new ResizeObserver(() => this.tam()).observe(el); this.tam();
    const laco = () => { requestAnimationFrame(laco); const t = performance.now(), dt = (t - this.ultimo) / 1000; this.ultimo = t; if (!this.parado) this.quadro(Math.min(dt, 0.05)); }; laco();
  }
  tam() { this.w = Math.max(50, this.el.clientWidth); this.h = Math.max(50, this.el.clientHeight); this.r.setSize(this.w, this.h); this.cena?.tam?.(); }
  quadro(dt) { for (const t of [...this.tw]) { t.t += dt * this.vel; const k = Math.min(1, t.t / t.d); t.f(t.linear ? k : suave(k)); if (k >= 1) { this.tw.delete(t); t.ok(); } } this.cena?.quadro(dt); }
  anima(d, f, linear) { return new Promise(ok => { if (this.imediato) { f(1); return ok(); } this.tw.add({ t: 0, d, f, ok, linear }); }); }
  limpa() { for (const t of this.tw) { t.f(1); t.ok(); } this.tw.clear(); }
  troca(c) { this.limpa(); this.cena?.fora?.(); this.cena = c; this.tam(); }
}
export function luzes(s) { s.add(new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 1.5)); const d = new THREE.DirectionalLight(0xffffff, 2); d.position.set(4, 8, 12); s.add(d); const e = new THREE.DirectionalLight(0x60a5fa, 0.8); e.position.set(-8, -2, 6); s.add(e); }
export function fundo(s, z = -3) { const g = new THREE.GridHelper(120, 120, 0x1d4ed8, 0x12284a); g.rotation.x = Math.PI / 2; g.position.z = z; g.material.transparent = true; g.material.opacity = 0.45; s.add(g);
  const n = 260, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - 0.5) * 60; p[i * 3 + 1] = (Math.random() - 0.5) * 80; p[i * 3 + 2] = z - 1 - Math.random() * 10; } const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(p, 3)); s.add(new THREE.Points(b, new THREE.PointsMaterial({ color: 0x4ade80, size: 0.05, transparent: true, opacity: 0.6 }))); }
export function caixaArred(w, h, d, r, cor, op = {}) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }); g.translate(0, 0, -d / 2); return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: cor, roughness: 0.35, metalness: 0.15, ...op })); }

export class CenaMaquina {
  constructor(motor) {
    this.m = motor; this.sF = new THREE.Scene(); this.sM = new THREE.Scene(); for (const s of [this.sF, this.sM]) { luzes(s); fundo(s); }
    this.cF = new THREE.PerspectiveCamera(38, 1, 0.1, 200); this.cM = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
    this.gF = new THREE.Group(); this.gM = new THREE.Group(); this.sF.add(this.gF); this.sM.add(this.gM);
    this.alvoF = V(0, 0); this.alvoM = V(0, 0); this.distF = 12; this.distM = 10; this.seguir = true; this.memSegue = true;
    const al = this.almofadas = ['f', 'm'].map(k => { const d = document.createElement('div'); d.className = 'almofada ' + k; motor.el.append(d); return d; });
    this.oF = new OrbitControls(this.cF, al[0]); this.oM = new OrbitControls(this.cM, al[1]); for (const o of [this.oF, this.oM]) { o.enableDamping = true; o.minDistance = 3; o.maxDistance = 70; o.maxPolarAngle = 2.6; o.minPolarAngle = 0.5; o.minAzimuthAngle = -1.1; o.maxAzimuthAngle = 1.1; }
    this.oF.addEventListener('start', () => { this.seguir = false; motor.el.dispatchEvent(new CustomEvent('camera')); }); this.oM.addEventListener('start', () => { this.memSegue = false; motor.el.dispatchEvent(new CustomEvent('camera')); });
    this.bola = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 16), new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xfacc15, emissiveIntensity: 1.6 })); this.luz = new THREE.PointLight(0xfde047, 6, 5); this.bola.add(this.luz); this.bola.visible = false; this.sF.add(this.bola);
    this.tM = placa('MEMÓRIA', { cor: '#86efac', alt: 0.34, peso: 700 }); this.sM.add(this.tM); this.tV = placa('As variáveis aparecem aqui', { cor: '#9fb4d4', alt: 0.22, fonte: 'Nunito,sans-serif' }); this.sM.add(this.tV); this.cx = new Map(); this.arr = new Map();
  }
  fora() { this.almofadas.forEach(a => a.remove()); this.oF.dispose(); this.oM.dispose(); }
  tam() { const { w, h } = this.m; this.vert = w < 620; const r = this.vert ? { f: [0, h * 0.42, w, h * 0.58], m: [0, 0, w, h * 0.42] } : { f: [0, 0, w * 0.55, h], m: [w * 0.55, 0, w * 0.45, h] }; this.ret = r;
    for (const [c, k] of [[this.cF, 'f'], [this.cM, 'm']]) { c.aspect = r[k][2] / r[k][3]; c.updateProjectionMatrix(); } this.almofadas.forEach((a, i) => { const q = r['fm'[i]]; Object.assign(a.style, { left: q[0] + 'px', top: h - q[1] - q[3] + 'px', width: q[2] + 'px', height: q[3] + 'px' }); }); this.enquadra(); this.arruma(true); }
  enquadra() { if (!this.D) return; const D = this.D, t = Math.tan(this.cF.fov * Math.PI / 360), a = this.cF.aspect; const dl = (D.x1 - D.x0 + 1) / (2 * t * a), da = (D.y1 + 1) / (2 * t); this.inteiro = da <= Math.max(dl, 11); this.largo = dl > 14.5; this.distF = Math.min(14.5, Math.max(this.inteiro ? Math.max(dl, da) : Math.max(dl, 9.5), 6.5)); if (this.largo) this.inteiro = da <= 14.5; this.meioX = (D.x0 + D.x1) / 2; if (this.seguir) this.mira(this.foco ?? 0, this.focoX ?? 0); }
  mira(y, x = 0) { this.foco = y; this.focoX = x; const D = this.D, vis = this.distF * Math.tan(this.cF.fov * Math.PI / 360), vx = vis * this.cF.aspect; this.alvoF.set(this.largo ? Math.min(Math.max(x, D.x0 + vx - 0.5), D.x1 - vx + 0.5) : this.meioX, this.inteiro ? -D.y1 / 2 : -Math.min(Math.max(y, vis - 0.5), D.y1 - vis + 0.5), 0); }
  monta(D) {
    this.m.limpa(); solta(this.gF); this.gF.clear(); this.D = D; this.nos = {}; this.foco = 0;
    for (const n of D.nos) { const g = new THREE.Group(); g.position.set(n.x, -n.y, 0); const s = new THREE.Shape(contorno(n).map(p => new THREE.Vector2(p[0], -p[1]))); const j = n.tipo === 'j', geo = new THREE.ExtrudeGeometry(s, { depth: j ? 0.12 : 0.34, bevelEnabled: !j, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 2 }); geo.translate(0, 0, j ? -0.06 : -0.17);
      const me = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: CORES[n.tipo], roughness: 0.38, metalness: 0.15, emissive: CORES[n.tipo], emissiveIntensity: 0.12 })); g.add(me); g.userData = { me, n };
      if (n.ls.length) { const p = placa(n.ls.map(l => l.replace(/<=/g, '≤').replace(/>=/g, '≥').replace(/<>/g, '≠')), { alt: 0.25, linha: 1.36 }); p.position.set(0, n.tipo === 'ler' ? -0.1 : 0, 0.24); g.add(p); } this.gF.add(g); this.nos[n.key] = g; }
    const mt = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.5 });
    for (const a of D.arestas) { const ps = a.pts.map(p => V(p[0], -p[1])); for (let i = 1; i < ps.length; i++) { const d = ps[i].clone().sub(ps[i - 1]), L = d.length(); if (L < 1e-3) continue; const c = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, L + 0.03, 8), mt); c.position.copy(ps[i - 1]).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(V(0, 1), d.clone().normalize()); this.gF.add(c); }
      if (!a.para.startsWith('j') || a.volta) { const u = ps.at(-1), d = u.clone().sub(ps.at(-2)).normalize(), c = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.22, 14), mt); c.position.copy(u).addScaledVector(d, -0.11); c.quaternion.setFromUnitVectors(V(0, 1), d); this.gF.add(c); }
      if (a.txt) { const p = placa(a.txt, { alt: 0.22, cor: a.rot === 'V' ? '#4ade80' : a.rot === 'F' ? '#f87171' : '#c4b5fd' }), [b, c] = a.pts; const k = a.rot[0] === 'c' ? a.pts[2] || c : null, vt = Math.abs(b[0] - c[0]) < 0.01; p.position.set(k ? k[0] + 0.1 + p.userData.w / 2 - 0.05 : vt ? b[0] + p.userData.w / 2 : b[0] + Math.sign(c[0] - b[0]) * p.userData.w / 2, -(k ? k[1] + 0.16 : vt ? b[1] + 0.18 : b[1] - 0.2), 0.1); this.gF.add(p); } }
    this.zera(); this.enquadra(); if (this.primeira !== false) { this.pulaCam(); this.primeira = false; }
  }
  pulaCam() { this.oF.target.copy(this.alvoF); this.cF.position.copy(this.alvoF).add(V(this.distF * 0.1, this.distF * 0.04, this.distF)); this.oM.target.copy(this.alvoM); this.cM.position.copy(this.alvoM).add(V(-this.distM * 0.1, this.distM * 0.05, this.distM)); }
  zera() { this.m.limpa(); solta(this.gM); this.gM.clear(); this.cx.clear(); this.arr.clear(); this.bola.visible = false; this.atual = null; Object.values(this.nos || {}).forEach(g => this.brilho(g, 0.12)); this.seguir = this.memSegue = true; this.arruma(true); if (this.D) this.mira(0); }
  brilho(g, v) { g.userData.me.material.emissiveIntensity = v; }
  // memória ---------------------------------------------------------------
  caixa(nome, peq) { const g = new THREE.Group(), w = peq ? 0.92 : 1.75, h = peq ? 0.8 : 0.95; const me = caixaArred(w, h, 0.5, 0.1, 0x16345f, { transparent: true, opacity: 0.92, emissive: 0x2563eb, emissiveIntensity: 0.12 }); g.add(me); g.userData = { me, w, h, peq }; if (nome) { const p = placa(nome, { alt: 0.27, cor: '#93c5fd' }); p.position.set(0, h / 2 + 0.24, 0.1); g.add(p); } this.gM.add(g); return g; }
  poeValor(g, v) { const u = g.userData; if (u.pv) { g.remove(u.pv); solta(u.pv); } const s = typeof v === 'string' ? `'${v}'` : fmt(v); let p = placa(s, { alt: u.peq ? 0.32 : 0.4, cor: v === true ? '#4ade80' : v === false ? '#f87171' : '#fff', peso: 700 }); const k = Math.min(1, (u.w - 0.08) / p.userData.w); p.scale.setScalar(k); p.userData.k = k; p.position.z = 0.3; g.add(p); u.pv = p; u.v = v;
    if (u.arr) { const a = u.arr; if (a.d === 2 && this.pixel) u.me.material.color.set(v === 1 ? 0x22c55e : 0x0b1b34); else if (a.d === 1) this.barras(a); } }
  barras(a) { const vs = [...a.cel.values()].map(c => c.userData.v).filter(x => typeof x === 'number'); const mx = Math.max(1, ...vs.map(Math.abs)); for (const c of a.cel.values()) { const u = c.userData; if (typeof u.v !== 'number') continue; const h = 0.08 + 1.5 * Math.abs(u.v) / mx; if (!u.barra) { u.barra = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1, 0.3).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.4 })); u.barra.position.set(0, u.h / 2 + 0.06, -0.05); c.add(u.barra); } u.barra.material.color.set(u.v < 0 ? 0xf87171 : 0x22c55e); u.barra.scale.y = h; } }
  pega(r) { if (!r.idx) { if (!this.cx.has(r.ch)) { this.cx.set(r.ch, this.caixa(r.nome)); this.arruma(); } return this.cx.get(r.ch); }
    const ak = r.ch + r.idx.length; let a = this.arr.get(ak); if (!a) { a = { nome: r.nome, d: r.idx.length, cel: new Map(), rot: new THREE.Group() }; this.gM.add(a.rot); this.arr.set(ak, a); } const k = r.idx.join(','); if (!a.cel.has(k)) { const g = this.caixa(null, true); g.userData.arr = a; g.userData.idx = r.idx; a.cel.set(k, g); this.arruma(); } return a.cel.get(k); }
  arruma(ja) {
    let y = 0, larg = 4; const pos = (o, x, yy) => { o.userData.alvo = V(x, yy); if (ja || !o.userData.posto) { o.position.set(x, yy, 0); o.userData.posto = 1; } };
    const es = [...this.cx.values()], n = es.length, col = n <= 4 ? Math.min(n, 2) || 1 : 3; es.forEach((g, i) => { const l = Math.floor(i / col), q = Math.min(col, n - l * col); pos(g, (i % col - (q - 1) / 2) * 2.05, y - l * 1.65); }); if (n) { larg = col * 2.05; y -= Math.ceil(n / col) * 1.65; }
    for (const a of this.arr.values()) { const ids = [...a.cel.values()].map(c => c.userData.idx); solta(a.rot); a.rot.clear();
      if (a.d === 1) { const i0 = Math.min(...ids.map(i => i[0])), i1 = Math.max(...ids.map(i => i[0])), q = i1 - i0 + 1, x0 = -(q - 1) / 2 * 1.02; y -= 1.25; for (const c of a.cel.values()) { const i = c.userData.idx[0]; pos(c, x0 + (i - i0) * 1.02, y); const p = placa(`[${i}]`, { alt: 0.2, cor: '#fcd34d' }); p.position.set(x0 + (i - i0) * 1.02, y - 0.6, 0.1); a.rot.add(p); } const p = placa(a.nome, { alt: 0.36, cor: '#93c5fd' }); p.position.set(x0 - 0.62 - p.userData.w / 2, y, 0.1); a.rot.add(p); larg = Math.max(larg, q * 1.02 + 2 * (p.userData.w + 0.4)); y -= 1.35; }
      else { const L = ids.map(i => i[0]), C = ids.map(i => i[1]), l0 = Math.min(...L), l1 = Math.max(...L), c0 = Math.min(...C), c1 = Math.max(...C), q = c1 - c0 + 1, x0 = -(q - 1) / 2 * 1.0; y -= 0.1; const t = placa(a.nome + '[i, j]', { alt: 0.32, cor: '#93c5fd' }); t.position.set(0, y + 0.25, 0.1); a.rot.add(t); y -= 0.3; for (let c = c0; c <= c1; c++) { const p = placa('j=' + c, { alt: 0.19, cor: '#fcd34d' }); p.position.set(x0 + (c - c0), y, 0.1); a.rot.add(p); } y -= 0.62; for (let l = l0; l <= l1; l++) { const p = placa('i=' + l, { alt: 0.19, cor: '#fcd34d' }); p.position.set(x0 - 0.85, y - (l - l0) * 0.9, 0.1); a.rot.add(p); } for (const c of a.cel.values()) { const [i, j] = c.userData.idx; pos(c, x0 + (j - c0), y - (i - l0) * 0.9); } larg = Math.max(larg, q + 2.2); y -= (l1 - l0 + 1) * 0.9 + 0.5; } }
    this.tM.position.set(0, 1.45, 0); this.tV.position.set(0, 0.9, 0); this.tV.visible = !n && !this.arr.size; if (this.tV.visible) y = -1.5; const top = 2.0, t = Math.tan(this.cM.fov * Math.PI / 360), alt = top - y + 0.2; this.distM = Math.max(7.5, (larg + 0.9) / (2 * t * this.cM.aspect), alt / (2 * t)); this.alvoM.set(0, (top + y) / 2, 0);
  }
  async voa(g, entra, cor) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), new THREE.MeshBasicMaterial({ color: cor })); this.sM.add(p); const b = g.userData.alvo || g.position, f = V(this.alvoM.x - this.distM * 0.36 * this.cM.aspect, b.y + 0.4, 1.4), [a, z] = entra ? [f, b] : [b, f]; await this.m.anima(0.42, k => { p.position.lerpVectors(a, z, k); p.position.z = 0.35 + Math.sin(k * Math.PI) * 1.1; }); this.sM.remove(p); solta(p); }
  pisca(g, cor) { const mt = g.userData.me.material; mt.emissive.set(cor); return this.m.anima(0.7, k => { mt.emissiveIntensity = 0.12 + (1 - k) * 1.1; const s = 1 + Math.sin(k * Math.PI) * 0.1; g.scale.set(s, s, s); if (k >= 1) { mt.emissive.set(0x2563eb); mt.emissiveIntensity = 0.12; g.scale.set(1, 1, 1); } }); }
  // um passo da execução ----------------------------------------------------
  async vai(ev, rotAnterior) {
    const k = chaveEvento(ev), g = this.nos[k]; if (!g) return; const y = g.userData.n.y, topo = V(g.position.x, g.position.y + g.userData.n.h / 2 + 0.06, 0.3); if (this.seguir) this.mira(y, g.position.x);
    if (this.atual == null) { this.bola.visible = true; this.bola.position.copy(topo); }
    else { const pts = caminho(this.D, this.atual, rotAnterior, k); if (this.nos[this.atual]) this.brilho(this.nos[this.atual], 0.12); if (pts) { const ps = [this.bola.position.clone().setZ(0), ...pts.map(p => V(p[0], -p[1]))], ac = [0]; for (let i = 1; i < ps.length; i++) ac.push(ac[i - 1] + ps[i].distanceTo(ps[i - 1])); const T = ac.at(-1); await this.m.anima(Math.min(1.1, 0.28 + T * 0.085), q => { const d = q * T; let i = 1; while (i < ps.length - 1 && ac[i] < d) i++; const u = (d - ac[i - 1]) / (ac[i] - ac[i - 1] || 1); this.bola.position.lerpVectors(ps[i - 1], ps[i], Math.min(1, Math.max(0, u))); this.bola.position.z = 0.35; }); } this.bola.position.copy(topo); }
    this.atual = k; this.brilho(g, 0.75); await this.m.anima(0.16, q => { const s = 1 + Math.sin(q * Math.PI) * 0.09; g.scale.set(s, s, 1); });
  }
  async memoria(ev) {
    const un = new Map(); (ev.lidas || []).forEach(l => un.set(l.ch + (l.idx || ''), l)); const L = [...un.values()].map(l => this.pega(l)).filter(Boolean);
    if (L.length) { L.forEach(g => this.pisca(g, 0xfacc15)); await Promise.all(L.slice(0, 4).map(g => this.voa(g, false, 0xfde047))); }
    for (const w of ev.grava || []) { const g = this.pega(w); await this.voa(g, true, 0x4ade80); this.poeValor(g, w.v); this.pisca(g, 0x22c55e); }
    if (ev.tipo === 'dec') { const g = this.nos[chaveEvento(ev)], p = placa(String(ev.r), { alt: 0.5, cor: ev.r ? '#4ade80' : '#f87171', fundo: 'rgba(4,12,28,.9)' }); p.position.copy(g.position).add(V(0, 0.1, 0.8)); this.gF.add(p); this.m.anima(1.1, q => { p.position.y = g.position.y + 0.1 + q * 0.9; p.material.opacity = 1 - q ** 3; if (q >= 1) { this.gF.remove(p); solta(p); } }); await this.m.anima(0.3, () => {}); }
  }
  quadro(dt) {
    const k = 1 - Math.exp(-dt * 3.2); if (this.seguir) { this.oF.target.lerp(this.alvoF, k); this.cF.position.lerp(this.alvoF.clone().add(V(this.distF * 0.1, this.distF * 0.04, this.distF)), k); } if (this.memSegue) { this.oM.target.lerp(this.alvoM, k); this.cM.position.lerp(this.alvoM.clone().add(V(-this.distM * 0.1, this.distM * 0.05, this.distM)), k); }
    for (const g of this.gM.children) if (g.userData.alvo) g.position.lerp(g.userData.alvo, 1 - Math.exp(-dt * 9)); this.oF.update(); this.oM.update(); if (this.bola.visible) this.bola.rotation.y += dt * 2;
    const r = this.m.r; r.setScissorTest(true); for (const [s, c, q] of [[this.sF, this.cF, this.ret.f], [this.sM, this.cM, this.ret.m]]) { r.setViewport(...q); r.setScissor(...q); r.render(s, c); } r.setScissorTest(false);
  }
}
