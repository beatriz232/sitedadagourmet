/* Página: monta as seções, a sacola e a mensagem do WhatsApp. Usa cardapio.js e horarios.js. */
const q = {};
const brl = (v) => 'R$ ' + v.toFixed(2).replace('.', ',');
const semP = (x) => x.p == null,
  preco = (x, n = 1) => (semP(x) ? 'a combinar' : brl(x.p * n));
const linha = (x) =>
  `<li class="linha" id="c-${x.id}"><h3><a href="#doce-${x.id}">${x.l || x.n}</a>${x.sub || x.d ? `<small>${x.sub || x.d}</small>` : ''}</h3><i class="pts"></i><span class="price${semP(x) ? ' comb' : ''}">${semP(x) ? 'A combinar' : brl(x.p)}</span>${x.cobre ? `<div class="qty"><a class="add" href="#doce-${x.id}" aria-label="Adicionar ${x.n}: escolher com ou sem cobertura">+</a></div>` : `<div class="qty"><button type="button" class="less" data-d="-1" data-id="${x.id}" aria-label="Tirar ${x.n}">−</button><output id="q-${x.id}" aria-live="polite">0</output><button type="button" class="add" data-d="1" data-id="${x.id}" aria-label="Adicionar ${x.n}">+</button></div>`}</li>`;
const extraBolos = `<div class="esp"><div><h3>Mini bolo <b>${brl(MINI)}</b></h3><p>Mesmos sabores, serve 1 pessoa. Com cobertura: ${brl(MINI_COB)}</p><a class="add" href="#doce-mi0">Escolher sabor</a></div><div><h3>Bolo piscina <b>${brl(PISCINA)}</b></h3><p>Qualquer sabor, cobertura à escolha. Serve de 10 a 12 pessoas</p><a class="add" href="#doce-pi0">Escolher sabor</a></div></div><p class="cobre"><span>Cobertura adicional: <b>+ ${brl(COBERTURA)}</b></span><small>Toque no + do bolo para escolher com ou sem cobertura</small></p>`;
/* seções do cardápio: código, nome e texto. A que não tiver doce ativo some sozinha */
const SEC = [
  ['pote', 'Potinhos', 'Doces de colher, prontos para entrega'],
  ['brownie', 'Brownies', 'Recheados e prontos para entrega'],
  ['bolo', 'Bolos caseiros', ''],
  ['trav', 'Sobremesas na travessa', 'Toque no preço do tamanho que você quer'],
].filter((s) => P.some((x) => x.g === s[0]));
document.getElementById('nomes').innerHTML = document.getElementById('cats').innerHTML = SEC.map(
  ([g, n]) => `<a href="#s-${g}">${n}</a>`,
).join('');
/* resumo de até que horas pedir (se mudar os HORÁRIOS, mude aqui também) */
const prazo =
  '<div class="prazo"><b>Até que horas pedir</b><dl><div><dt>Para a manhã</dt><dd>20h <small>do dia anterior</small></dd></div><div><dt>Para a tarde</dt><dd>11h <small>do mesmo dia</small></dd></div><div><dt>Para a noite</dt><dd>14h <small>do mesmo dia</small></dd></div></dl></div>';
document.getElementById('menu').innerHTML = SEC.map(([g, n, t]) => {
  const l = P.filter((x) => x.g === g && !x.pai);
  return `<section class="sec" id="s-${g}" style="--n:${l.length}"><div class="st"><h2>${n}</h2>${g === 'bolo' || g === 'trav' ? '<b class="selo">Por encomenda</b>' : ''}${t ? `<p>${t}</p>` : ''}${g === 'bolo' || g === 'trav' ? prazo : ''}</div>${
    g === 'trav'
      ? `<div class="tb"><div class="tl th" aria-hidden="true"><span></span>${TAM.map(([t, p]) => `<span>${t}<small>${p}</small></span>`).join('')}</div>${TRAVESSAS.map(
          ([n], i) =>
            `<div class="tl"><h3>${n}</h3>${l
              .filter((x) => x.tv === i)
              .map(
                (x) =>
                  `<a href="#doce-${x.id}" aria-label="${x.n}, ${semP(x) ? 'preço a combinar' : brl(x.p)}"><small>${x.l}</small>${semP(x) ? 'A combinar' : brl(x.p)}</a>`,
              )
              .join('')}</div>`,
        ).join('')}</div>`
      : `<div><ul class="lista">${l.map(linha).join('')}</ul>${g === 'bolo' ? extraBolos : ''}</div>`
  }</section>`;
}).join('');
const $ = (id) => document.getElementById(id);
try {
  const s = JSON.parse(localStorage.getItem('dada-pedido2') || '{}');
  for (const k in s.q || {}) if (P.some((x) => x.id === k)) q[k] = s.q[k];
  if (s.nome) $('nome').value = s.nome;
  if (s.modo) $('modo').value = s.modo;
  if (s.end) $('end').value = s.end;
} catch (e) {}
let autoDia = false; /* mudou sozinho para Outro dia */
function render() {
  const lj = loja();
  $('ab').hidden = !lj.txt;
  $('ab').textContent = lj.txt || '';
  $('ab').classList.toggle('sim', !!lj.aberto);
  const items = P.filter((x) => q[x.id] > 0);
  for (const x of P) {
    if (!$('q-' + x.id)) continue;
    $('q-' + x.id).textContent = q[x.id] || 0;
    $('c-' + x.id).classList.toggle('tem', q[x.id] > 0);
  }
  const modo = $('modo').value,
    taxa = modo === 'entrega' ? 2 : 0;
  const sub = items.reduce((s, x) => s + (x.p || 0) * q[x.id], 0);
  const total = sub + (items.length ? taxa : 0);
  $('lines').innerHTML =
    items
      .map(
        (x) =>
          `<li class="lp"><span>${x.n}<small>${preco(x, q[x.id])}</small></span><span class="mq"><button type="button" data-d="-1" data-id="${x.id}" aria-label="Tirar ${x.n}">−</button><b>${q[x.id]}</b><button type="button" data-d="1" data-id="${x.id}" aria-label="Adicionar ${x.n}">+</button></span></li>`,
      )
      .join('') +
    (items.length && taxa ? `<li><span>Entrega</span><span>${brl(taxa)}</span></li>` : '');
  $('empty').hidden = items.length > 0;
  $('endL').hidden = modo === 'retirada';
  const comb = items.some(semP),
    totTxt = brl(total) + (comb ? ' + itens a combinar' : '');
  $('total').textContent = brl(total);
  $('combTxt').hidden = !comb;
  const qt = items.reduce((s, x) => s + q[x.id], 0);
  $('barT').textContent = qt ? 'Pedido ' + brl(total) : 'Pedido';
  $('barN').textContent = qt;
  $('barN').hidden = !qt;
  $('bar').classList.toggle('on', qt > 0);
  const nome = $('nome').value.trim(),
    end = $('end').value.trim(),
    obs = $('obs').value.trim();
  const temEnc = items.some((x) => x.g === 'bolo' || x.g === 'trav');
  const rh = document.querySelector('input[name=quando][value=hoje]'),
    hOk = horas(dia0(), modo, temEnc).length > 0;
  if (!hOk && rh.checked) {
    document.querySelector('input[name=quando][value=agendar]').checked = true;
    autoDia = true;
  } else if (hOk && autoDia && !$('dia').value) {
    rh.checked = true;
    autoDia = false;
  }
  rh.closest('label').hidden = !hOk;
  $('encTxt').hidden = hOk && !temEnc;
  $('encTxt').textContent = temEnc
    ? 'Bolos e sobremesas na travessa são por encomenda. ' +
      (hOk
        ? 'Pedindo agora, para hoje ficam prontos a partir das ' +
          (agoraCE().getHours() < PEDIR_TARDE ? TARDE : NOITE) +
          'h.'
        : 'Para receber no mesmo dia, o pedido vai até as ' +
          PEDIR_NOITE +
          'h.' +
          (agoraCE().getHours() >= PEDIR_MANHA ? ' Para amanhã, a partir das ' + TARDE + 'h.' : ''))
    : 'O horário de hoje já encerrou. Escolha outro dia.';
  const quando = document.querySelector('input[name=quando]:checked').value;
  $('diaL').hidden = quando !== 'agendar';
  const diaV = $('dia').value;
  let diaTxt = '';
  if (quando === 'agendar' && diaV) {
    const [y, mo, d] = diaV.split('-').map(Number);
    const dt = new Date(y, mo - 1, d);
    const wd = dt.toLocaleDateString('pt-BR', { weekday: 'long' });
    diaTxt =
      wd.charAt(0).toUpperCase() +
      wd.slice(1) +
      ', ' +
      String(d).padStart(2, '0') +
      '/' +
      String(mo).padStart(2, '0');
  }
  $('diaTxt').hidden = !diaTxt;
  $('diaTxt').textContent = diaTxt ? 'Encomenda para: ' + diaTxt : '';
  const pag = $('pag').value,
    troco = $('troco').value.trim();
  $('trocoL').hidden = pag !== 'dinheiro';
  $('pagTxt').textContent = {
    pix: 'Enviaremos a chave Pix pelo WhatsApp.',
    dinheiro: 'Pagamento na entrega ou na retirada.',
    cartao: 'Enviaremos o link de pagamento do banco pelo WhatsApp.',
  }[pag];
  const pagTxt = {
    pix: 'Pix',
    dinheiro: 'Dinheiro' + (troco ? ' (troco para R$ ' + troco + ')' : ''),
    cartao: 'Cartão – aguardo o link de pagamento',
  }[pag];
  /* horas que o cliente pode escolher */
  {
    const d = quando === 'hoje' ? dia0() : diaV ? new Date(diaV + 'T00:00') : null,
      o = d ? horas(d, modo, temEnc) : [],
      v = $('hora').value;
    const h =
      `<option value="">${d ? (o.length ? 'Escolha' : 'Sem horário neste dia') : 'Escolha o dia antes'}</option>` +
      o.map((x) => `<option>${x}</option>`).join('');
    if ($('hora').dataset.h !== h) {
      $('hora').innerHTML = h;
      $('hora').dataset.h = h;
      $('hora').value = o.includes(v) ? v : '';
    }
    $('hora').disabled = !o.length;
  }
  const hora = $('hora').value,
    as = hora ? ', às ' + hora : '';
  const quandoTxt =
    (quando === 'agendar'
      ? diaTxt
        ? 'Encomenda para ' + diaTxt
        : 'Encomenda (dia a combinar)'
      : temEnc
        ? 'Encomenda para hoje'
        : 'Para hoje') + as;
  const modoTxt = {
    entrega: 'Entrega no Conjunto Ceará' + (end ? ' – ' + end : ''),
    retirada: 'Retirada no Conjunto Ceará',
    uber: 'Uber ou 99, corrida por minha conta' + (end ? ' – ' + end : ''),
  }[modo];
  const msg = [
    'Olá, Dadá Gourmet! Quero fazer um pedido:',
    '',
    ...items.map((x) => `• ${q[x.id]}x ${x.n} – ${preco(x, q[x.id])}`),
    '',
    ...(taxa && items.length ? ['Taxa de entrega: ' + brl(taxa)] : []),
    'Total: ' + totTxt,
    'Quando: ' + quandoTxt,
    'Receber: ' + modoTxt,
    'Pagamento: ' + pagTxt,
    ...(nome ? ['Nome: ' + nome] : []),
    ...(obs ? ['Obs.: ' + obs] : []),
  ].join('\n');
  const a = $('send');
  a.href = 'https://wa.me/5585989088848?text=' + encodeURIComponent(msg);
  a.setAttribute('aria-disabled', items.length ? 'false' : 'true');
  try {
    localStorage.setItem('dada-pedido2', JSON.stringify({ q, nome, modo: $('modo').value, end }));
  } catch (e) {}
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-id]');
  if (!b) return;
  const id = b.dataset.id;
  q[id] = Math.max(0, Math.min(50, (q[id] || 0) + Number(b.dataset.d)));
  render();
});
for (const id of ['nome', 'modo', 'end', 'obs', 'dia', 'hora', 'pag', 'troco'])
  $(id).addEventListener('input', render);
for (const r of document.querySelectorAll('input[name=quando]'))
  r.addEventListener('change', render);
{
  const t = agoraCE();
  t.setDate(t.getDate() + 1);
  $('dia').min =
    t.getFullYear() +
    '-' +
    String(t.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(t.getDate()).padStart(2, '0');
}
render();
setInterval(render, 60000);
/* página do doce: abre pelo endereço #doce-..., então o botão voltar do celular também fecha */
const dlg = $('doce');
let atual = null,
  qtd = 1,
  dentro = false;
/* brownies: troca de recheio dentro da janela */
const RECHEIO = { bn: 'Ninho', bb: 'Brigadeiro' };
const infoDe = {
  pote: 'Pronta entrega.',
  brownie: 'Pronta entrega.',
  bolo: 'Feito por encomenda.',
  trav: 'Feita por encomenda.',
};
function valor() {
  $('dQ').textContent = qtd;
  $('dM').disabled = qtd < 2;
  $('dA').textContent = semP(atual) ? 'Adicionar ao pedido' : 'Adicionar ' + brl(atual.p * qtd);
}
function mostra(x) {
  atual = x;
  $('dN').textContent = x.n;
  $('dD').textContent = x.d || '';
  $('dD').hidden = !x.d;
  $('dP').textContent = semP(x) ? 'Preço a combinar' : brl(x.p);
  const gr = [];
  if (RECHEIO[x.id])
    gr.push(['Recheio', Object.entries(RECHEIO).filter(([i]) => P.some((y) => y.id === i))]);
  if (x.fam) {
    const acha = (sab, cob) => P.find((y) => y.fam === x.fam && y.sab === sab && y.cob === cob);
    if (x.fam !== 'bo') gr.push(['Sabor', BOLOS.map(([l], i) => [acha(i, x.cob).id, l])]);
    if (x.fam !== 'pi')
      gr.push([
        'Com ou sem cobertura?',
        [0, 1].map((c) => {
          const y = acha(x.sab, c);
          return [y.id, c ? 'Com cobertura, ' + brl(y.p) : 'Sem cobertura, ' + brl(y.p)];
        }),
      ]);
  }
  $('dV').innerHTML = gr
    .filter(([, o]) => o.length > 1)
    .map(
      ([t, o]) =>
        `<fieldset class="vars"><legend>${t}</legend><div>${o.map(([i, n]) => `<button type="button" data-v="${i}" aria-pressed="${i === x.id}">${n}</button>`).join('')}</div></fieldset>`,
    )
    .join('');
  $('dV').hidden = !$('dV').innerHTML;
  $('dR').textContent = semP(x) ? infoDe[x.g] + ' Confirmamos o valor pelo WhatsApp.' : infoDe[x.g];
  valor();
}
function rota() {
  const id = (location.hash.match(/^#doce-(\w+)$/) || [])[1];
  const x = P.find((y) => y.id === id);
  if (!x) {
    if (dlg.open) dlg.close();
    return;
  }
  qtd = 1;
  mostra(x);
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
let tVolta;
function volta() {
  if (dlg.open) dlg.close();
  if (dentro) {
    dentro = false;
    history.back();
    tVolta = setTimeout(() => {
      if (location.hash.startsWith('#doce-') && !dlg.open)
        history.replaceState(null, '', location.pathname + location.search);
    }, 400);
  } else {
    history.replaceState(null, '', location.pathname + location.search);
    rota();
  }
}
document.addEventListener('click', (e) => {
  if (e.target.closest('a[href^="#doce-"]')) {
    dentro = true;
    clearTimeout(tVolta);
  }
});
addEventListener('hashchange', rota);
for (const b of document.querySelectorAll('[data-voltar]')) b.addEventListener('click', volta);
dlg.addEventListener('click', (e) => {
  if (e.target === dlg) volta();
});
dlg.addEventListener('cancel', (e) => {
  e.preventDefault();
  volta();
});
$('dV').addEventListener('click', (e) => {
  const i = e.target.dataset.v;
  if (!i) return;
  const g = [...$('dV').children].indexOf(e.target.closest('fieldset'));
  history.replaceState(null, '', '#doce-' + i);
  mostra(P.find((y) => y.id === i));
  $('dV').children[g].querySelector('[aria-pressed=true]').focus({ preventScroll: true });
});
$('dM').addEventListener('click', () => {
  qtd = Math.max(1, qtd - 1);
  valor();
});
$('dX').addEventListener('click', () => {
  qtd = Math.min(50, qtd + 1);
  valor();
});
$('dA').addEventListener('click', () => {
  q[atual.id] = Math.min(50, (q[atual.id] || 0) + qtd);
  render();
  volta();
});
$('dS').addEventListener('click', async () => {
  const b = $('dS');
  try {
    if (navigator.share)
      await navigator.share({ title: 'Dadá Gourmet: ' + atual.n, url: location.href });
    else {
      await navigator.clipboard.writeText(location.href);
      b.textContent = 'Link copiado';
      setTimeout(() => (b.textContent = 'Compartilhar este doce'), 2000);
    }
  } catch (e) {}
});
rota();
/* as abas só aparecem na faixa de cima depois que os nomes saem da tela */
new IntersectionObserver(([e]) => document.body.classList.toggle('rolou', !e.isIntersecting), {
  rootMargin: '-62px 0px 0px',
}).observe($('nomes'));
/* marca a aba da seção que está na tela */
{
  const ab = [...document.querySelectorAll('.abas a')];
  const io = new IntersectionObserver(
    (es) => {
      for (const e of es) {
        const a = ab.find((a) => a.hash === '#' + e.target.id);
        if (e.isIntersecting) {
          a.setAttribute('aria-current', 'true');
          const n = $('cats');
          n.scrollTo({ left: a.offsetLeft - n.offsetLeft - 16, behavior: 'smooth' });
        } else a.removeAttribute('aria-current');
      }
    },
    { rootMargin: '-35% 0px -64% 0px' },
  );
  for (const x of document.querySelectorAll('.sec')) io.observe(x);
}
/* abrir e fechar a janela do pedido */
const ped = $('pedido');
for (const b of document.querySelectorAll('[data-abrir]'))
  b.addEventListener('click', () => ped.showModal());
$('fechar').addEventListener('click', () => ped.close());
/* confere o que falta antes de abrir o WhatsApp */
function falta() {
  const ent = $('modo').value === 'entrega',
    ag = document.querySelector('input[name=quando]:checked').value === 'agendar';
  $('e-hora').textContent = 'Escolha o horário.';
  const e = {
    nome: !$('nome').value.trim(),
    end: ent && !$('end').value.trim(),
    dia: ag && !$('dia').value,
    hora: !$('hora').value,
  };
  for (const k in e) {
    $('e-' + k).hidden = !e[k];
    $(k).setAttribute('aria-invalid', e[k]);
  }
  return Object.keys(e).filter((k) => e[k]);
}
let tentou = false;
$('send').addEventListener('click', (ev) => {
  tentou = true;
  const f = falta();
  if (f.length) {
    ev.preventDefault();
    $(['nome', 'end', 'dia', 'hora'].find((k) => f.includes(k))).focus();
  }
});
ped.addEventListener('input', () => {
  if (tentou) falta();
});
/* setinha de voltar ao topo: aparece no fim da página, no celular */
new IntersectionObserver(([e]) => $('subir').classList.toggle('on', e.isIntersecting), {
  rootMargin: '0px 0px -90px',
}).observe($('receber'));
$('subir').addEventListener('click', () => scrollTo({ top: 0 }));
/* aviso de adicionado à sacola */
let tAviso;
function avisa(n) {
  $('avisoT').textContent = n + ' foi para a sacola';
  $('aviso').classList.add('on');
  clearTimeout(tAviso);
  tAviso = setTimeout(() => $('aviso').classList.remove('on'), 2600);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-id][data-d="1"]');
  if (b && !ped.open) avisa(P.find((x) => x.id === b.dataset.id).n);
});
$('dA').addEventListener('click', () => avisa(atual.n));
ped.addEventListener('click', (e) => {
  if (e.target === ped) {
    const r = ped.getBoundingClientRect();
    if (e.clientX < r.left) ped.close();
  }
});
