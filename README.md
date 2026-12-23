# Site institucional para escritório de advocacia

Site estático em [Astro](https://astro.build), responsivo, sem cookies e sem rastreadores.

## Rodar

```sh
npm install
npm run dev      # http://localhost:4321
npm test         # regras de telefone, e-mail e mensagens
npm run build    # verifica os tipos e gera dist/
```

Requer Node 22.23.4 ou mais recente.

## Antes de publicar

1. Preencha `src/data/escritorio.ts` (nome, OAB, WhatsApp, telefone, endereço, equipe e URL). Enquanto houver dados de exemplo, o build lista o que falta e todas as páginas saem com `noindex`.
2. Defina `formEndpoint` no mesmo arquivo. Serve qualquer serviço que aceite `POST` de formulário e responda com status 2xx (Formspree, n8n, API própria). Se o serviço exigir uma chave como campo, adicione um `<input type="hidden">` em `src/components/Formulario.astro`. Vazio, o site oferece o envio por WhatsApp ou e-mail.
3. Peça a um(a) advogado(a) do escritório para revisar os textos: áreas e prazos legais (`src/data/areas.ts`), compromissos e dúvidas (`src/pages/index.astro`) e privacidade (`src/pages/privacidade.astro`).

### GitHub Pages

Cada push no `main` publica o site (`.github/workflows/pages.yml`). Antes, em **Settings > Pages**, escolha **GitHub Actions** em **Source**. Em repositório privado, o Pages exige um plano pago do GitHub.

### Outras hospedagens

Publique a pasta `dist/` em qualquer hospedagem estática. Em subpasta, rode o build com `SITE_BASE=/subpasta`.

## Onde fica cada coisa

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/escritorio.ts` | Dados do escritório |
| `src/data/areas.ts` | Áreas de atuação; cada item gera uma página |
| `src/components/Atendimento.astro` | Atendimento online em três perguntas |
| `src/components/Formulario.astro` | Formulário de contato |
| `src/components/Fachada.astro` | Colunata da página inicial (desenhada para seis áreas) |
| `src/styles/global.css` | Cores, tipografia e botões |
| `public/og.png` | Imagem exibida ao compartilhar o link |

## Publicidade na advocacia

Os textos foram escritos tendo em vista o Provimento 205/2021 da OAB: tom informativo, sem promessa de resultado, preços, depoimentos ou comparações. Mantenha esse critério ao editar.
