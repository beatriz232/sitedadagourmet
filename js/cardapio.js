/* Cardápio: produtos e preços. É aqui que se muda um valor ou um sabor. */
/* g: seção, n: nome, p: preço, d: descrição. on: false esconde o item */
const ALL = [
  { id: 'pu', g: 'pote', n: 'Pudim', p: 7, d: 'Potinho de 120 ml' },
  { id: 'br', g: 'pote', n: 'Brigadeirão', p: 8, d: 'Potinho de 120 ml' },
  { id: 'to', g: 'pote', n: 'Torta de limão', p: 8, d: 'Potinho de 120 ml' },
  /* sem "p" (preço) o doce aparece como "Preço a combinar" */
  { id: 'ab', g: 'pote', n: 'Delícia de abacaxi', p: 8, d: 'Creme com pedaços de abacaxi' },
  { id: 'bn', g: 'brownie', n: 'Brownie com Ninho', p: 7.5, d: 'Potinho de 120 ml' },
  { id: 'bb', g: 'brownie', n: 'Brownie com brigadeiro', p: 7.5, d: 'Potinho de 120 ml' },
];
/* TRAVESSAS: nome e preço de 500 ml, 1 litro e 2 litros. null = "A combinar" */
const TRAVESSAS = [
  ['Torta de limão', 30, 55, 100],
  ['Bombom de uva', 45, 80, 150],
  ['Bombom de morango', 45, 80, 150],
  ['Surpresa de uva', 45, 80, 150],
  ['Escondido de brownie', 30, 55, 100],
  ['Delícia de abacaxi', 30, 50, 90],
  ['Pavê de maracujá', 30, 50, 85],
  ['Brigadeirão', 30, 50, 90],
  ['Pudim', 25, 50, 90],
  ['Pavê tradicional', 25, 40, 80],
  ['Mousse na travessa', 30, 50, 90],
];
const TAM = [
  ['500 ml', '3 a 4 pessoas'],
  ['1 litro', '6 a 8 pessoas'],
  ['2 litros', '12 a 15 pessoas'],
];
TRAVESSAS.forEach(([n, ...ps], i) =>
  ps.forEach((p, k) =>
    ALL.push({
      id: 'tv' + i + '_' + k,
      g: 'trav',
      tv: i,
      l: TAM[k][0],
      n: n + ' (' + TAM[k][0] + ')',
      p,
      d:
        'Serve de ' +
        TAM[k][1] +
        (n === 'Mousse na travessa'
          ? '. Escreva o sabor que você quer nas observações do pedido.'
          : ''),
    }),
  ),
);
/* BOLOS: [nome na lista, nome no pedido, preço]. Para mudar um preço, mude só aqui */
const BOLOS = [
  ['Amanteigado', 'Bolo amanteigado', 15],
  ['Chocolate', 'Bolo de chocolate', 15],
  ['Mesclado', 'Bolo mesclado', 15],
  ['Formigueiro', 'Bolo formigueiro', 15],
  ['Laranja', 'Bolo de laranja', 15],
  ['Limão', 'Bolo de limão', 15],
  ['Milho', 'Bolo de milho', 20],
  ['Mole', 'Bolo mole', 20],
  ['Fofo de ninho', 'Bolo fofo de ninho', 20],
  ['Chocolate com café', 'Bolo de chocolate com café', 20],
  ['Abacaxi', 'Bolo de abacaxi', 25],
  ['Goiabada', 'Bolo de goiabada', 25],
  ['Milho cremoso', 'Bolo de milho cremoso', 25],
  ['Mole com coco', 'Bolo mole com coco', 25],
  ['Cenoura com chocolate', 'Bolo de cenoura com chocolate', 25],
];
const COBERTURA = 5,
  MINI = 10,
  MINI_COB = 12,
  PISCINA = 25;
const DUAS = [
  'Fofo de ninho',
  'Chocolate com café',
]; /* aparecem em duas linhas: sem e com cobertura */
BOLOS.forEach(([l, n, p], i) => {
  const duas = DUAS.includes(l);
  ALL.push(
    { id: 'bo' + i, g: 'bolo', fam: 'bo', sab: i, cob: 0, l, n, p, cobre: !duas },
    {
      id: 'bo' + i + 'c',
      pai: duas ? '' : 'bo' + i,
      g: 'bolo',
      fam: 'bo',
      sab: i,
      cob: 1,
      l,
      sub: 'Com cobertura',
      n: n + ' (com cobertura)',
      p: p + COBERTURA,
    },
  );
  ALL.push(
    {
      id: 'mi' + i,
      pai: 'mi',
      g: 'bolo',
      fam: 'mi',
      sab: i,
      cob: 0,
      n: 'Mini bolo (' + l + ')',
      p: MINI,
      d: 'Serve 1 pessoa',
    },
    {
      id: 'mi' + i + 'c',
      pai: 'mi',
      g: 'bolo',
      fam: 'mi',
      sab: i,
      cob: 1,
      n: 'Mini bolo (' + l + ', com cobertura)',
      p: MINI_COB,
      d: 'Serve 1 pessoa',
    },
  );
  ALL.push({
    id: 'pi' + i,
    pai: 'pi',
    g: 'bolo',
    fam: 'pi',
    sab: i,
    cob: 0,
    n: 'Bolo piscina (' + l + ')',
    p: PISCINA,
    d: 'Serve de 10 a 12 pessoas. Escreva a cobertura que você quer nas observações do pedido.',
  });
});
const P = ALL.filter((x) => x.on !== false);
