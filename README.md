# App Comercial Next.js - Live Audiobooks por Renata Pialarissi

Este projeto é um app em Next.js para apresentar e vender vídeos de audiobooks gravados no YouTube.

**Domínio:** `repialarissi.com`

## Estrutura

- `package.json` — dependências e scripts do Next.js
- `app/layout.js` — layout raiz do app
- `app/page.js` — página inicial com conteúdo comercial
- `app/login/page.js` — autenticação segura com NextAuth
- `app/dashboard/page.js` — área de cliente autenticado
- `app/globals.css` — estilos globais
- `vercel.json` — configuração para deploy
- `DEPLOY.md` — instruções de deploy no Vercel

## Como usar localmente

1. No terminal, rode:
   ```bash
   npm install
   ```
2. Crie um arquivo `.env.local` usando o modelo `.env.local.example` e adicione as suas chaves.
3. Para desenvolvimento com `localhost:3000`:
   ```bash
   npm run dev
   ```

## Deploy em Produção

Para fazer deploy com o domínio `repialarissi.com`:

1. Siga as instruções em `DEPLOY.md`
2. Configure o domínio no Vercel
3. Atualize as variáveis de ambiente
4. O app estará disponível em `https://repialarissi.com`

## Rotas Disponíveis

- `/` — página inicial
- `/login` — login seguro
- `/dashboard` — área de cliente (protegida)
- `/success` — confirmação de compra
- `/canceled` — compra cancelada

## Funcionalidades

✅ Checkout Stripe integrado
✅ Autenticação segura com NextAuth
✅ Área privada para clientes
✅ Design moderno e responsivo
✅ Hospedagem gratuita no Vercel

## Próximo passo

Rode `npm run dev` e visite `http://localhost:3000` para testar localmente.
