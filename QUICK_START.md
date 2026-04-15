# 🚀 Guia Rápido de Deploy - repialarissi.com

## ⚡ OPÇÃO 1: Deploy Automático (Mais Fácil)

Execute o script automático:

```bash
cd '/Users/marcelosilva/Documents/1. Marcelo Silva/APP IA'
./deploy.sh
```

O script vai:
- ✅ Verificar se tudo está configurado
- ✅ Criar/fazer push para GitHub (pede link do repo)
- ✅ Fazer deploy no Vercel automaticamente
- ✅ Dar instruções para configurar domínio e variáveis

## 📋 OPÇÃO 2: Deploy Manual (Passo a Passo)

### ✅ Passo 1: Testar Localmente (Opcional)

```bash
./test-local.sh
```

### ✅ Passo 2: Criar repositório no GitHub (2 minutos)

1. Acesse https://github.com/new
2. Nome: `live-audiobooks-renata`
3. Descrição: `App comercial de audiobooks ao vivo`
4. Escolha **Public** ou **Private**
5. Clique em "Create repository"
6. **NÃO** clique em nada, apenas copie o link do repositório

### ✅ Passo 3: Fazer Push (1 minuto)

```bash
cd '/Users/marcelosilva/Documents/1. Marcelo Silva/APP IA'
git remote add origin https://github.com/SEU_USUARIO/live-audiobooks-renata.git
git branch -M main
git push -u origin main
```

Substitua `SEU_USUARIO` pelo seu usuário do GitHub.

### ✅ Passo 4: Deploy no Vercel (2 minutos)

1. Acesse https://vercel.com
2. Clique em "New Project"
3. Clique em "Continue with GitHub"
4. Autorize o Vercel no GitHub
5. Selecione o repositório `live-audiobooks-renata`
6. Clique em "Import"
7. Clique em "Deploy"

### ✅ Passo 5: Configurar Domínio (5 minutos)

No Vercel, após o deploy:

1. Vá para "Settings" → "Domains"
2. Clique em "Add Domain"
3. Digite: `repialarissi.com`
4. Clique em "Continue"
5. Siga as instruções para configurar o DNS no seu provedor de domínio

### Para testar rápido:
- Clique em "Edit" e configura um domínio `.vercel.app` automaticamente
- Depois pode mudar para `repialarissi.com`

### ✅ Passo 6: Adicionar Variáveis de Ambiente (2 minutos)

No Vercel, vá para "Settings" → "Environment Variables" e adicione:

```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_XXXXX
STRIPE_SECRET_KEY=sk_live_XXXXX
STRIPE_PRICE_MONTHLY=price_XXXXX
STRIPE_PRICE_VIP=price_XXXXX
NEXTAUTH_URL=https://repialarissi.com
NEXTAUTH_SECRET=seu_secret_muito_seguro_aleatorio_24_caracteres
```

**Onde conseguir essas chaves:**
- Stripe: https://dashboard.stripe.com/apikeys
- NEXTAUTH_SECRET: Qualquer string aleatória (use mesmo valor para todos os ambientes)

## ✅ Pronto! 🎉

Depois de configurar:
- App estará em: https://repialarissi.com
- Login em: https://repialarissi.com/login
- Dashboard em: https://repialarissi.com/dashboard

## ❓ Problemas?

Se der erro:
1. Verifique se as variáveis de ambiente estão certas no Vercel
2. Visite https://vercel.com/dashboard e veja os logs de build
3. Faça um novo push para GitHub para triggerar um novo build

## 💡 Próximas Etapas

Depois que estiver rodando:
- [ ] Adicionar mais audiobooks em `app/page.js`
- [ ] Integrar com banco de dados real (Firebase, Postgres)
- [ ] Adicionar cupons de desconto
- [ ] Criar página de termo de uso/privacidade
