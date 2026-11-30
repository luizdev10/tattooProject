# Pedro Menezes & Bruna Tattoo

Site do estúdio, feito em React + Vite.

## Rodar localmente

```bash
npm install
npm run dev
```

## Publicar na Cloudflare Pages

1. No painel da Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** e escolha este repositório.
2. Configuração do build:
   - **Project name:** `pedromenezes-tattoo` (vira `pedromenezes-tattoo.pages.dev`)
   - **Production branch:** `main`
   - **Framework preset:** Vite (ou nenhum)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Clique em **Save and Deploy**. Cada push na branch de produção publica de novo; as outras branches ganham um link de prévia.

A versão do Node vem do arquivo `.node-version`. Como o build não gera `404.html`, a Cloudflare trata o site como SPA e qualquer rota cai no app, que mostra a página 404 própria quando o endereço não existe.

### Endereço do site

O endereço público (usado no link canônico, nas tags de compartilhamento, no `sitemap.xml` e no `robots.txt`) é `https://pedromenezestattoo.pedromenezestatto61.workers.dev` (constante `SITE_PADRAO` em `vite.config.js`).

Se o nome do projeto na Cloudflare for outro, ou quando houver domínio próprio, crie a variável de ambiente **`VITE_SITE_URL`** em **Settings → Variables and Secrets** (ex.: `https://pedromenezestattoo.com.br`) e faça um novo deploy. Também dá para mudar o padrão em `vite.config.js`.

### Cabeçalhos

`public/_headers` define cache longo para os arquivos de `/assets` (que têm hash no nome) e alguns cabeçalhos básicos de segurança.
