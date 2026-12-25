# Astrobit

Landing page da Astrobit, agência digital em Maringá. HTML, CSS e JavaScript puros, sem etapa de build: abra `index.html` no navegador.

## Estrutura

```
index.html      conteúdo da página
css/            tema.css (cores e modo noturno), base.css e um arquivo por seção
scripts/        utilitarios.js (carregar primeiro) e um arquivo por função
assets/         ícones e ilustrações em SVG
```

A ordem dos arquivos em `index.html` importa: `tema.css` e `base.css` vêm primeiro e `acessibilidade.css` por último.

## Onde mudar

| O quê | Onde |
|---|---|
| Preços da hospedagem | início de `scripts/planos.js` e perguntas frequentes em `index.html` |
| Preços de criação e do domínio | `index.html` (cartão e `data-pedido`); o domínio também em `scripts/planos.js` |
| Cores | `css/tema.css` |
| E-mail de contato | `index.html` e `scripts/contato.js` |
| Textos, telefone e depoimentos | `index.html` |

## Pendências antes de publicar

- Remover `<meta name="robots" content="noindex">` de `index.html`, que impede o Google de listar a página.
- Trocar o telefone fictício e os depoimentos de exemplo.
- Registrar o domínio e criar a caixa `contato@astrobit.com.br`.
- Trocar o envio por `mailto:` por envio direto pelo servidor.
- Publicar a política de privacidade.

A consulta de domínio usa os serviços RDAP públicos do Registro.br e da Verisign. As fontes vêm do Google Fonts.
