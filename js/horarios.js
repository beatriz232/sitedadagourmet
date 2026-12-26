/* Horários: retirada, entrega e prazos de encomenda. */
/* hora de Fortaleza (UTC-3), seja qual for o fuso do aparelho */
const agoraCE = () => {
  const n = new Date();
  return new Date(n.getTime() + (n.getTimezoneOffset() - 180) * 6e4);
};
/* HORÁRIOS (em horas; 0 = domingo, 6 = sábado). Para mudar, mexa só aqui */
const RETIRADA = [8, 22]; /* retirada e Uber/99, todos os dias */
const ENTREGA = (d) =>
  d === 0 || d === 6 ? [8, 22] : [20, 22]; /* fim de semana : segunda a sexta */
const ENC_CEDO = 6; /* encomenda pode ser retirada a partir desta hora */
/* bolos e travessas: até que horas pedir */
const TARDE = 13,
  NOITE = 18; /* a tarde começa às 13h e a noite às 18h */
const PEDIR_TARDE = 11; /* para a tarde de hoje, pedir até as 11h */
const PEDIR_NOITE = 14; /* para a noite de hoje, pedir até as 14h */
const PEDIR_MANHA = 20; /* para a manhã de amanhã, pedir até as 20h de hoje */
const dia0 = (k = 0) => {
  const n = agoraCE();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate() + k);
};
/* horas livres num dia, de meia em meia hora */
function horas(dia, modo, encomenda) {
  const n = agoraCE();
  const agora = n.getHours() + n.getMinutes() / 60;
  const faltam = Math.round((dia - dia0()) / 864e5); // dias até a data
  if (faltam < 0) return [];

  let [abre, fecha] = modo === 'entrega' ? ENTREGA(dia.getDay()) : RETIRADA;

  if (encomenda) {
    if (modo !== 'entrega') abre = ENC_CEDO;
    if (faltam === 0) {
      if (agora < PEDIR_TARDE) abre = Math.max(abre, TARDE);
      else if (agora < PEDIR_NOITE) abre = Math.max(abre, NOITE);
      else return []; // não dá mais tempo para hoje
    }
    if (faltam === 1 && agora >= PEDIR_MANHA) abre = Math.max(abre, TARDE);
  } else if (faltam === 0) {
    abre = Math.max(abre, agora);
  }

  const livres = [];
  for (let h = Math.ceil(abre * 2) / 2; h <= fecha; h += 0.5) {
    const hora = String(Math.floor(h)).padStart(2, '0');
    livres.push(hora + (h % 1 ? ':30' : ':00'));
  }
  return livres;
}
function loja() {
  const h = agoraCE().getHours(),
    [a, b] = RETIRADA;
  return h >= a && h < b
    ? { aberto: true, txt: 'Aberto até as ' + b + 'h' }
    : { txt: 'Fechado, abre ' + (h < a ? 'hoje' : 'amanhã') + ' às ' + a + 'h' };
}
