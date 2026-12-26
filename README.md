# Dadá Gourmet

**Site:** [dadagourmet.vercel.app](https://dadagourmet.vercel.app)

Cardápio online da Dadá Gourmet, doceria artesanal em Fortaleza, CE. O cliente escolhe os doces, monta o pedido na sacola e envia tudo pronto pelo WhatsApp.

## O que o site faz

- Mostra potinhos, brownies, bolos caseiros e sobremesas na travessa, com preços.
- Soma o pedido e a taxa de entrega.
- Oferece só os horários possíveis para entrega, retirada e encomendas.
- Avisa se a loja está aberta ou fechada.
- Confere nome, endereço, dia e horário antes de abrir o WhatsApp.
- Adapta-se a celular, tablet e computador.

## Tecnologias

HTML, CSS e JavaScript puros, sem instalação nem etapa de build. O código é formatado com o Prettier. As fontes Lora e Poppins vêm do Google Fonts.

## Estrutura

```
index.html        estrutura da página
css/style.css     visual e adaptação a cada tela
js/cardapio.js    produtos e preços
js/horarios.js    horários de entrega, retirada e encomenda
js/app.js         seções, sacola e mensagem do WhatsApp
img/              logo, fotos da capa e imagem de compartilhamento
```

## Como rodar

Abra a pasta no VS Code, clique com o botão direito em `index.html` e escolha **Open with Live Server**.

## Como mudar o cardápio

| O que mudar | Onde |
|---|---|
| Potinhos e brownies | lista `ALL`, em `js/cardapio.js` |
| Bolos e preços | lista `BOLOS`, em `js/cardapio.js` |
| Cobertura, mini bolo e bolo piscina | `COBERTURA`, `MINI`, `MINI_COB` e `PISCINA`, em `js/cardapio.js` |
| Travessas (500 ml, 1 litro e 2 litros) | lista `TRAVESSAS`, em `js/cardapio.js` |
| Horários e prazos de encomenda | `js/horarios.js` |

- Use ponto no preço: `7.5` aparece como R$ 7,50.
- `on:false` esconde um item sem apagar.
- Se mudar os horários, atualize também o quadro "Até que horas pedir" (`prazo`, em `js/app.js`) e os textos de "Como receber", no `index.html`.
- A taxa de entrega aparece no cálculo (`taxa`, em `js/app.js`), na opção de entrega do pedido e em "Como receber".

## Publicação

O site fica na Vercel, ligada a este repositório. Cada envio para a branch `main` atualiza o site. Para testar antes, envie a mudança em outra branch: a Vercel cria um endereço de teste.

## Contato

Instagram: [@dadagourmetofc](https://www.instagram.com/dadagourmetofc)
