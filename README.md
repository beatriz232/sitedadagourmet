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

HTML, CSS e JavaScript puros, em um único arquivo, sem instalação nem etapa de build. As fontes Lora e Poppins vêm do Google Fonts.

## Estrutura

```
index.html      página, estilos e código
img/            logo, fotos da capa e imagem de compartilhamento
.vercelignore   arquivos que não vão para o site
```

## Como rodar

Abra a pasta no VS Code, clique com o botão direito em `index.html` e escolha **Open with Live Server**.

## Como mudar o cardápio

Tudo fica dentro do `<script>` do `index.html`:

| O que mudar | Onde |
|---|---|
| Potinhos e brownies | lista `ALL` |
| Bolos e preços | lista `BOLOS` |
| Cobertura, mini bolo e bolo piscina | `COBERTURA`, `MINI`, `MINI_COB` e `PISCINA` |
| Travessas (500 ml, 1 litro e 2 litros) | lista `TRAVESSAS` |
| Horários e prazos de encomenda | bloco `HORÁRIOS` |

- Use ponto no preço: `7.5` aparece como R$ 7,50.
- `on:false` esconde um item sem apagar.
- Se mudar os horários, atualize também o quadro "Até que horas pedir" (`prazo`) e os textos de "Como receber".
- A taxa de entrega aparece no cálculo (`taxa`), na opção de entrega do pedido e em "Como receber".

## Publicação

O site fica na Vercel, ligada a este repositório. Cada envio para a branch `main` atualiza o site. Para testar antes, envie a mudança em outra branch: a Vercel cria um endereço de teste.

## Contato

Instagram: [@dadagourmetofc](https://www.instagram.com/dadagourmetofc)
