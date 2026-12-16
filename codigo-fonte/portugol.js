// Portugol do livro "Algoritmos e Lógica de Programação" (Souza, Gomes, Soares e Concilio, 3ª ed.)
// Analisador + executor passo a passo. Sem dependências: roda no navegador e no Node.
export class ErroPortugol extends Error { constructor(msg, linha) { super(msg); this.linha = linha; } }
const semAcento = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const CHAVES = new Set(['inicio','fim','se','entao','senao','caso','seja','enquanto','faca','repita','ate','para','ler','exibir','div','mod','and','or','not','true','false']);
export const FUNCOES = {
  ln:[1,Math.log], exp:[1,Math.exp], int:[1,Math.trunc], frac:[1,x=>x-Math.trunc(x)], trunc:[1,Math.trunc], round:[1,Math.round], sqr:[1,x=>x*x],
  sqrt:[1,x=>{ if(x<0) throw new ErroPortugol('Raiz quadrada de número negativo não é um número real.'); return Math.sqrt(x); }],
  sin:[1,Math.sin], cos:[1,Math.cos], arctan:[1,Math.atan], abs:[1,Math.abs],
  length:[1,s=>String(s).length], concat:[2,(a,b)=>String(a)+String(b)], copy:[3,(s,i,n)=>String(s).substr(i-1,n)], pos:[2,(a,b)=>String(b).indexOf(a)+1],
};
export function tokenizar(fonte) {
  const toks = [], linhas = fonte.split('\n');
  linhas.forEach((ln, li) => {
    let i = 0; const linha = li + 1;
    while (i < ln.length) {
      const c = ln[i], r = ln.slice(i); let m;
      if (/\s/.test(c)) { i++; continue; }
      if (r.startsWith('//')) { toks.push({ t:'com', v:r, linha, i }); break; }
      if ((m = r.match(/^(['"‘’“”])(.*?)(['"‘’“”])/))) { toks.push({ t:'str', v:m[2], bruto:m[0], linha, i }); i += m[0].length; continue; }
      if (/['"‘’“”]/.test(c)) throw new ErroPortugol('Faltou fechar o texto com apóstrofe.', linha);
      if ((m = r.match(/^\d+(\.\d+)?([eE][-+]?\d+)?/))) {
        if (/^\d+,\d/.test(r) && false) throw 0;
        toks.push({ t:'num', v:parseFloat(m[0]), bruto:m[0], linha, i }); i += m[0].length; continue; }
      if ((m = r.match(/^[\p{L}_][\p{L}\d_]*/u))) { const k = semAcento(m[0]);
        toks.push({ t: CHAVES.has(k) ? 'kw' : 'id', v:k, bruto:m[0], linha, i }); i += m[0].length; continue; }
      if ((m = r.match(/^(<-|←|<>|≠|<=|≤|>=|≥|[-+*/=<>()[\],:])/))) {
        const v = { '←':'<-', '≠':'<>', '≤':'<=', '≥':'>=' }[m[0]] || m[0];
        toks.push({ t:'op', v, bruto:m[0], linha, i }); i += m[0].length; continue; }
      throw new ErroPortugol(`Não reconheço o símbolo "${c}".`, linha);
    }
  });
  return toks;
}
export function analisar(fonte) {
  const T = tokenizar(fonte).filter(t => t.t !== 'com'); let p = 0, seq = 0;
  const ult = () => (T[Math.min(p, T.length - 1)] || { linha: 1 }).linha;
  const vê = (v, k = 0) => T[p + k] && T[p + k].t !== 'str' && T[p + k].v === v;
  const erro = (m, l) => { throw new ErroPortugol(m, l ?? ult()); };
  const come = (v, msg) => vê(v) ? T[p++] : erro(msg || `Esperava "${v}"${T[p] ? `, mas encontrei "${T[p].bruto ?? T[p].v}"` : ' e o algoritmo acabou'}.`);
  // precedência da Tabela 3.8: not → * / div mod and → + - or → relacionais
  const fator = () => {
    const t = T[p]; if (!t) erro('A expressão está incompleta.');
    if (t.t === 'num') { p++; return { k:'lit', v:t.v, bruto:t.bruto }; }
    if (t.t === 'str') { p++; return { k:'lit', v:t.v, str:true }; }
    if (t.v === 'true' || t.v === 'false') { p++; return { k:'lit', v:t.v === 'true' }; }
    if (t.v === 'not') { p++; return { k:'un', op:'not', a:fator(), linha:t.linha }; }
    if (t.v === '-') { p++; return { k:'un', op:'-', a:fator(), linha:t.linha }; }
    if (t.v === '(') { p++; const e = expr(); come(')', 'Faltou fechar o parêntese ")".'); return { ...e, par:true }; }
    if (t.t === 'id') {
      if (vê('(', 1)) { if (!FUNCOES[t.v]) erro(`A função "${t.bruto}" não existe neste Portugol.`); p += 2; const args = [expr()]; while (vê(',')) { p++; args.push(expr()); } come(')', 'Faltou fechar o parêntese ")".');
        if (args.length !== FUNCOES[t.v][0]) erro(`${t.bruto} precisa de ${FUNCOES[t.v][0]} valor(es).`); return { k:'fun', f:t.v, args, linha:t.linha }; }
      return ref();
    }
    erro(`Não esperava "${t.bruto ?? t.v}" aqui.`);
  };
  const ref = () => { const t = T[p]; if (!t || t.t !== 'id') erro('Aqui precisa vir o nome de uma variável.'); p++;
    const r = { k:'var', nome:t.bruto, ch:t.v, linha:t.linha }; if (vê('[')) { p++; r.idx = [expr()]; while (vê(',')) { p++; r.idx.push(expr()); } come(']', 'Faltou fechar o colchete "]".'); } return r; };
  const bin = (prox, ops) => () => { let a = prox(); while (T[p] && T[p].t !== 'str' && ops.includes(T[p].v)) { const t = T[p++]; a = { k:'bin', op:t.v, a, b:prox(), linha:t.linha }; } return a; };
  const termo = bin(fator, ['*','/','div','mod','and']), soma = bin(termo, ['+','-','or']), expr = bin(soma, ['=','<>','<','>','<=','>=']);
  const FIM = new Set(['fim','senao','ate']);
  const no = (o, t) => ({ id: ++seq, linha: t.linha, ...o });
  const bloco = (caso) => { const r = []; while (T[p] && !(T[p].t === 'kw' && FIM.has(T[p].v)) && !(caso && rotulo())) r.push(cmd()); return r; };
  const rotulo = () => { const t = T[p]; return t && (t.t === 'num' || t.t === 'str') && vê(':', 1) || (vê('-') && T[p+1]?.t === 'num' && vê(':', 2)); };
  const fim = q => { const l = T[p]; if (!vê('fim')) erro(`Faltou "Fim ${q}".`); p++; if (!vê(semAcento(q))) erro(`Aqui deveria ser "Fim ${q}".`, l.linha); p++; return l.linha; };
  const cmd = () => {
    const t = T[p];
    if (t.t === 'id') { const alvo = ref(); if (vê('=')) erro('Para guardar um valor use ← (digite <-). O sinal = serve só para comparar.'); come('<-', `Esperava ← (digite <-) depois de "${t.bruto}".`); return no({ tipo:'atr', alvo, e:expr() }, t); }
    if (t.t !== 'kw') erro(`Não entendi o comando que começa com "${t.bruto ?? t.v}".`);
    switch (t.v) {
      case 'ler': { p++; come('('); const vs = [ref()]; while (vê(',')) { p++; vs.push(ref()); } come(')'); return no({ tipo:'ler', vs }, t); }
      case 'exibir': { p++; come('('); const es = [expr()]; while (vê(',')) { p++; es.push(expr()); } come(')'); return no({ tipo:'exibir', es }, t); }
      case 'se': { p++; const c = expr(); come('entao', 'Faltou "Então" depois da condição do Se.'); const V = bloco(); let F = null, lf; if (vê('senao')) { lf = T[p].linha; p++; F = bloco(); } const lz = fim('Se'); return no({ tipo:'se', c, V, F, lf, lz }, t); }
      case 'enquanto': { p++; const c = expr(); come('faca', 'Faltou "Faça" depois da condição do Enquanto.'); const B = bloco(); const lz = fim('Enquanto'); return no({ tipo:'enq', c, B, lz }, t); }
      case 'repita': { p++; const B = bloco(); if (!vê('ate')) erro('Faltou "Até" para fechar o Repita.'); const la = T[p].linha; p++; return no({ tipo:'rep', B, c:expr(), la }, t); }
      case 'para': { p++; const v = ref(); if (v.idx) erro('A variável contadora não pode ser um vetor.'); come('<-', 'No Para, use ← depois do contador: Para i ← 1 Até N Faça.'); const a = expr(); come('ate'); const b = expr(); come('faca', 'Faltou "Faça" no final do Para.'); const B = bloco(); const lz = fim('Para'); return no({ tipo:'para', v, a, b, B, lz }, t); }
      case 'caso': { p++; const e = expr(); come('seja'); const ops = []; while (rotulo()) { let s = 1; const l = T[p].linha; if (vê('-')) { s = -1; p++; } const val = T[p++]; p++; ops.push({ v: val.t === 'num' ? s * val.v : val.v, str: val.t === 'str', linha:l, B:bloco(true) }); } let F = null, lf; if (vê('senao')) { lf = T[p].linha; p++; F = bloco(); } const lz = fim('Caso'); return no({ tipo:'caso', e, ops, F, lf, lz }, t); }
    }
    erro(`Não esperava "${t.bruto}" aqui.`);
  };
  if (!vê('inicio')) erro('Todo algoritmo começa com a palavra "Início".', 1);
  const li = T[p++].linha; const corpo = bloco();
  if (!vê('fim')) erro(vê('senao') ? 'Este "Senão" não tem um "Se" aberto.' : vê('ate') ? 'Este "Até" não tem um "Repita" aberto.' : 'Faltou a palavra "Fim" no final do algoritmo.');
  const lf = T[p++].linha; if (p < T.length) erro(T[p].t === 'kw' ? `Sobrou "Fim ${T[p].bruto}": confira se todo bloco foi aberto.` : 'Há comandos depois do "Fim".');
  return { corpo, li, lf };
}
export function analisarExpressao(txt) { const a = analisar('Início\nx <- ' + txt + '\nFim'); return a.corpo[0].e; }
export const fmt = v => typeof v === 'number' ? (Number.isInteger(v) ? String(v) : String(parseFloat(v.toFixed(4)))) : String(v);
const PREC = { not:4, '*':3, '/':3, div:3, mod:3, and:3, '+':2, '-':2, or:2 };
export function texto(e) { // expressão → texto
  if (!e) return '';
  switch (e.k) {
    case 'lit': return e.str || typeof e.v === 'string' ? `'${e.v}'` : (e.bruto ?? fmt(e.v));
    case 'var': return e.nome + (e.idx ? `[${e.idx.map(texto).join(',')}]` : '');
    case 'fun': return `${e.f}(${e.args.map(texto).join(', ')})`;
    case 'un': { const s = e.op === 'not' ? `not ${e.a.par ? texto(e.a) : texto(e.a)}` : `-${texto(e.a)}`; return e.par ? `(${s})` : s; }
    case 'bin': { const s = `${texto(e.a)} ${e.op} ${texto(e.b)}`; return e.par ? `(${s})` : s; }
  }
}
const ehNum = v => typeof v === 'number';
export function operar(op, a, b, linha) {
  const ex = m => { throw new ErroPortugol(m, linha); };
  if (op === 'and' || op === 'or') { if (typeof a !== 'boolean' || typeof b !== 'boolean') ex(`O operador ${op} só combina valores lógicos. Coloque cada comparação entre parênteses: (A > 0) ${op} (B > 0).`); return op === 'and' ? a && b : a || b; }
  if (['=','<>','<','>','<=','>='].includes(op)) { if (typeof a !== typeof b) ex(`Não dá para comparar ${fmt(a)} com ${fmt(b)}: os tipos são diferentes.`);
    return { '=':a === b, '<>':a !== b, '<':a < b, '>':a > b, '<=':a <= b, '>=':a >= b }[op]; }
  if (op === '+' && typeof a === 'string' && typeof b === 'string') return a + b;
  if (!ehNum(a) || !ehNum(b)) ex(`A operação ${op} precisa de números, mas recebeu ${fmt(a)} e ${fmt(b)}.`);
  if ((op === 'div' || op === 'mod')) { if (!Number.isInteger(a) || !Number.isInteger(b)) ex(`${op} só funciona com números inteiros.`); if (b === 0) ex('Divisão por zero!'); return op === 'div' ? Math.trunc(a / b) : a % b; }
  if (op === '/' && b === 0) ex('Divisão por zero!');
  const r = { '+':a + b, '-':a - b, '*':a * b, '/':a / b }[op]; return Math.abs(r) < 1e12 && !Number.isInteger(r) ? parseFloat(r.toPrecision(14)) : r;
}
// Executor: generator que devolve um evento por símbolo visitado no fluxograma.
// Quando precisa de um dado, devolve {pede:'nome'} e recebe o valor por next(valor).
export function* executar(alg, limite = 20000) {
  const M = new Map(); let passos = 0;
  const chave = (r, idx) => idx ? `${r.ch}[${idx.join(',')}]` : r.ch;
  const evento = (o) => { if (++passos > limite) throw new ErroPortugol('O algoritmo passou de ' + limite + ' passos. Parece uma repetição infinita: confira a condição de parada.', o.linha); return o; };
  let lidas = [];
  const indices = (r) => r.idx && r.idx.map(i => { const v = val(i); if (!Number.isInteger(v)) throw new ErroPortugol(`O índice de ${r.nome} precisa ser inteiro, mas vale ${fmt(v)}.`, r.linha); return v; });
  const val = e => {
    switch (e.k) {
      case 'lit': return e.v;
      case 'var': { const ix = indices(e), k = chave(e, ix); if (!M.has(k)) { if (!ix && e.ch === 'pi') return Math.PI;
          throw new ErroPortugol(ix ? `${e.nome}[${ix.join(',')}] não existe: essa posição nunca recebeu valor (índice fora do ${ix.length > 1 ? 'intervalo da matriz' : 'vetor'}?).` : `A variável ${e.nome} ainda não recebeu valor.`, e.linha); } lidas.push({ nome:e.nome, ch:e.ch, idx:ix, v:M.get(k) }); return M.get(k); }
      case 'un': { const a = val(e.a); if (e.op === 'not') { if (typeof a !== 'boolean') throw new ErroPortugol('not só funciona com valor lógico: use parênteses, como em not (A > 0).', e.linha); return !a; } if (!ehNum(a)) throw new ErroPortugol('Só dá para trocar o sinal de números.', e.linha); return -a; }
      case 'bin': { const a = val(e.a), b = val(e.b); return operar(e.op, a, b, e.linha); }
      case 'fun': { const a = e.args.map(val); try { return FUNCOES[e.f][1](...a); } catch (x) { x.linha = e.linha; throw x; } }
    }
  };
  const ler = e => { lidas = []; const v = val(e); return v; };
  const grava = (r, v, ix) => { M.set(chave(r, ix), v); return { nome:r.nome, ch:r.ch, idx:ix, v }; };
  const logico = (e, linha) => { const v = ler(e); if (typeof v !== 'boolean') throw new ErroPortugol('A condição precisa resultar em true ou false.', linha); return v; };
  function* blocoX(B) { for (const c of B) yield* cmdX(c); }
  function* cmdX(c) {
    const b = { no:c.id, linha:c.linha };
    switch (c.tipo) {
      case 'atr': { lidas = []; const ix = indices(c.alvo); const v = val(c.e); const l = lidas; yield evento({ ...b, tipo:'atr', lidas:l, grava:[grava(c.alvo, v, ix)], txt:`${texto(c.alvo)} ← ${texto(c.e)}` }); break; }
      case 'ler': { const g = []; for (const r of c.vs) { lidas = []; const ix = indices(r); const v = yield { pede: r.nome + (ix ? `[${ix.join(',')}]` : ''), no:c.id, linha:c.linha }; g.push(grava(r, v, ix)); } yield evento({ ...b, tipo:'ler', lidas:[], grava:g, txt:`Ler(${c.vs.map(texto).join(', ')})` }); break; }
      case 'exibir': { lidas = []; const vs = c.es.map(val); yield evento({ ...b, tipo:'exibir', lidas, saida:vs, txt:`Exibir(${vs.map(fmt).join(' ')})` }); break; }
      case 'se': { const v = logico(c.c, c.linha); yield evento({ ...b, tipo:'dec', lidas, r:v, txt:texto(c.c) }); if (v) yield* blocoX(c.V); else if (c.F) yield* blocoX(c.F); break; }
      case 'enq': while (true) { const v = logico(c.c, c.linha); yield evento({ ...b, tipo:'dec', lidas, r:v, txt:texto(c.c) }); if (!v) break; yield* blocoX(c.B); } break;
      case 'rep': while (true) { yield* blocoX(c.B); const v = logico(c.c, c.la); yield evento({ ...b, linha:c.la, tipo:'dec', lidas, r:v, txt:texto(c.c) }); if (v) break; } break;
      case 'para': { const a = ler(c.a); const la = lidas; const fim = val(c.b); if (!Number.isInteger(a) || !Number.isInteger(fim)) throw new ErroPortugol('O Para precisa de valores inicial e final inteiros.', c.linha);
        yield evento({ ...b, parte:'ini', tipo:'atr', lidas:la, grava:[grava(c.v, a)], txt:`${c.v.nome} ← ${texto(c.a)}` });
        while (true) { const i = M.get(c.v.ch), r = i <= fim; yield evento({ ...b, tipo:'dec', lidas:[{ nome:c.v.nome, ch:c.v.ch, v:i }], r, txt:`${c.v.nome} <= ${texto(c.b)}` }); if (!r) break; yield* blocoX(c.B);
          yield evento({ ...b, parte:'inc', tipo:'atr', lidas:[], grava:[grava(c.v, M.get(c.v.ch) + 1)], txt:`${c.v.nome} ← ${c.v.nome} + 1` }); } break; }
      case 'caso': { const v = ler(c.e); let k = c.ops.findIndex(o => o.v === v); yield evento({ ...b, tipo:'caso', lidas, r:k, valor:v, txt:`Caso ${texto(c.e)} = ${fmt(v)}` }); if (k >= 0) yield* blocoX(c.ops[k].B); else if (c.F) yield* blocoX(c.F); break; }
    }
  }
  yield evento({ no:'ini', linha:alg.li, tipo:'ini', txt:'Início', lidas:[] });
  yield* blocoX(alg.corpo);
  yield evento({ no:'fim', linha:alg.lf, tipo:'fim', txt:'Fim', lidas:[] });
  return M;
}
export function converteEntrada(s) { s = String(s).trim(); if (/^[-+]?\d+([.,]\d+)?([eE][-+]?\d+)?$/.test(s)) return parseFloat(s.replace(',', '.')); if (/^(true|verdadeiro)$/i.test(s)) return true; if (/^(false|falso)$/i.test(s)) return false; return s.replace(/^['"](.*)['"]$/, '$1'); }
// Executa de uma vez (testes automáticos e gabarito)
export function rodar(fonte, entradas = [], limite) {
  const g = executar(analisar(fonte), limite), ev = [], saida = [], q = [...entradas]; let r = g.next(), quer = 0;
  while (!r.done) { const e = r.value; if (e.pede) { if (!q.length) throw new ErroPortugol(`Faltou um valor de entrada para ${e.pede}.`, e.linha); quer++; r = g.next(converteEntrada(q.shift())); continue; } ev.push(e); if (e.saida) saida.push(e.saida.map(fmt).join(' ')); r = g.next(); }
  return { saida, eventos: ev, memoria: r.value, sobrou: q.length };
}
const norm = s => semAcento(String(s)).replace(/\s+/g, ' ').trim();
// Confere a saída: cada item esperado precisa aparecer, na ordem; números comparados com tolerância.
export function confere(saida, esperado) {
  const tx = norm(saida.join(' ')); const nums = (tx.match(/-?\d+(\.\d+)?/g) || []).map(Number); const soNum = esperado.every(x => typeof x === 'number');
  if (soNum) return nums.length === esperado.length && esperado.every((x, i) => Math.abs(x - nums[i]) < 0.011);
  let resto = tx; for (const x of esperado) { const k = typeof x === 'number' ? fmt(x) : norm(x); const i = resto.search(new RegExp('(^|[^a-z0-9.-])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-z0-9])')); if (i < 0) return false; resto = resto.slice(i + k.length); } return true;
}

// Modo exato: a saída precisa ter só o que foi pedido (ignora acentos, maiúsculas e espaços).
export const exato = (saida, esperado) => norm(saida.map(v => typeof v === 'number' ? fmt(v) : v).join(' ')) === norm(esperado.map(v => typeof v === 'number' ? fmt(v) : v).join(' '));
