# Deploy no Vercel com Domínio repialarissi.com

## Passo 1: Preparar o Projeto

1. Certifique-se de que o projeto está no GitHub:
   ```bash
   git init
   git add .
   git commit -m "App comercial de audiobooks com Stripe e NextAuth"
   git push -u origin main
   ```

## Passo 2: Deploy no Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Selecione o repositório do GitHub
4. Clique em "Deploy"

## Passo 3: Configurar Domínio

1. No Vercel, vá para **Settings** → **Domains**
2. Clique em "Add Domain"
3. Digite: `repialarissi.com`
4. Siga as instruções para configurar os DNS records no seu provedor de domínio

### Records DNS a configurar:
- **CNAME**: `repialarissi.com` aponta para `cname.vercel-dns.com`
- Ou use os nameservers do Vercel

## Passo 4: Variáveis de Ambiente

No Vercel, vá para **Settings** → **Environment Variables** e adicione:

```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_XXXXX
STRIPE_SECRET_KEY=sk_live_XXXXX
STRIPE_PRICE_MONTHLY=price_XXXXX
STRIPE_PRICE_VIP=price_XXXXX
NEXTAUTH_URL=https://repialarissi.com
NEXTAUTH_SECRET=seu_secret_muito_seguro_aleatorio
```

## Passo 5: Testar

Após configurar o domínio:
- Acesse https://repialarissi.com
- Teste o login em https://repialarissi.com/login
- Teste o checkout
- Confirme se tudo funciona

## Próximas Customizações

- Integrar banco de dados para usuários reais (PostgreSQL, MongoDB, etc.)
- Adicionar suporte a múltiplos audiobooks
- Criar sistema de cupons
- Adicionar relatórios de vendas

## Suporte

Para configuração de domínio ou problemas:
- Vercel Docs: https://vercel.com/docs/concepts/projects/domains
- NextAuth Docs: https://next-auth.js.org/deployment
