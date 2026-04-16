#!/bin/bash

# 🚀 Script de Deploy Automático - repialarissi.com
# Este script automatiza o máximo possível do deploy

set -e  # Parar se houver erro

echo "🚀 Iniciando deploy automático do app repialarissi.com"
echo "======================================================"
echo ""

# Verificar se Git está configurado
if ! git config --global user.name > /dev/null 2>&1; then
    echo "❌ Git não está configurado. Configure seu nome e email:"
    echo "git config --global user.name 'Seu Nome'"
    echo "git config --global user.email 'seu@email.com'"
    exit 1
fi

echo "✅ Git configurado: $(git config --global user.name) <$(git config --global user.email)>"
echo ""

# Verificar se estamos no diretório correto
if [ ! -f "package.json" ] || [ ! -d "app" ]; then
    echo "❌ Execute este script dentro do diretório do projeto!"
    exit 1
fi

echo "📁 Diretório do projeto: $(pwd)"
echo ""

# Verificar se já existe repositório Git
if [ -d ".git" ]; then
    echo "✅ Repositório Git já existe"
else
    echo "🔧 Inicializando repositório Git..."
    git init
    git add .
    git commit -m "App comercial de audiobooks Renata Pialarissi"
    echo "✅ Repositório Git inicializado"
fi

echo ""

# Verificar se já tem remote
if git remote get-url origin > /dev/null 2>&1; then
    CURRENT_REMOTE=$(git remote get-url origin)
    echo "✅ Remote 'origin' já configurado: $CURRENT_REMOTE"

    if [[ "$CURRENT_REMOTE" == *"SEU_USUARIO"* || "$CURRENT_REMOTE" == *"github.com/SEU_USUARIO"* || "$CURRENT_REMOTE" == *"live-audiobooks-renata.git"* ]]; then
        echo ""
        echo "⚠️  O remote atual parece ser um placeholder ou não está configurado corretamente."
        read -p "🔗 Insira o link real do repositório GitHub: " GITHUB_URL

        if [ -z "$GITHUB_URL" ]; then
            echo "❌ Link não fornecido. Saindo..."
            exit 1
        fi

        git remote set-url origin "$GITHUB_URL"
        echo "✅ Remote atualizado: $GITHUB_URL"
    fi
else
    echo "❌ Remote 'origin' não configurado!"
    echo ""
    echo "📋 PASSOS MANUAIS NECESSÁRIOS:"
    echo "=============================="
    echo ""
    echo "1️⃣ CRIAR REPOSITÓRIO NO GITHUB:"
    echo "   • Acesse: https://github.com/new"
    echo "   • Nome: live-audiobooks-renata"
    echo "   • Descrição: App comercial de audiobooks"
    echo "   • Escolha: Public ou Private"
    echo "   • Clique: Create repository"
    echo ""
    echo "2️⃣ COPIE O LINK DO REPOSITÓRIO E COLE ABAIXO:"
    echo ""
    read -p "🔗 Link do repositório GitHub: " GITHUB_URL

    if [ -z "$GITHUB_URL" ]; then
        echo "❌ Link não fornecido. Saindo..."
        exit 1
    fi

    echo "🔧 Configurando remote origin..."
    git remote add origin "$GITHUB_URL"
    echo "✅ Remote configurado: $GITHUB_URL"
fi

echo ""

# Fazer push para GitHub
echo "📤 Fazendo push para GitHub..."
git branch -M main
git push -u origin main
echo "✅ Código enviado para GitHub!"
echo ""

# Verificar se Vercel CLI está instalado
if ! command -v vercel &> /dev/null; then
    echo "⚠️  Vercel CLI não encontrado. Instalando..."
    npm install -g vercel
    echo "✅ Vercel CLI instalado"
else
    echo "✅ Vercel CLI encontrado"
fi

echo ""

# Login no Vercel (se necessário)
echo "🔐 Verificando login no Vercel..."
if ! vercel whoami > /dev/null 2>&1; then
    echo "❌ Você não está logado no Vercel!"
    echo ""
    echo "📋 FAÇA LOGIN NO VERCEL:"
    echo "========================"
    echo ""
    echo "Execute: vercel login"
    echo ""
    echo "Depois execute este script novamente."
    exit 1
else
    echo "✅ Logado no Vercel como: $(vercel whoami)"
fi

echo ""

# Deploy no Vercel
echo "🚀 Fazendo deploy no Vercel..."
vercel --prod --yes

# Capturar URL do deploy
DEPLOY_URL=$(vercel --prod 2>/dev/null | grep -o 'https://[^ ]*\.vercel\.app' | tail -1)

if [ -n "$DEPLOY_URL" ]; then
    echo ""
    echo "🎉 DEPLOY CONCLUÍDO!"
    echo "==================="
    echo ""
    echo "🌐 App disponível em: $DEPLOY_URL"
    echo ""
    echo "📋 PRÓXIMOS PASSOS MANUAIS:"
    echo "==========================="
    echo ""
    echo "1️⃣ CONFIGURAR DOMÍNIO:"
    echo "   • Acesse: https://vercel.com/dashboard"
    echo "   • Vá para Settings → Domains"
    echo "   • Adicione: repialarissi.com"
    echo "   • Configure os DNS records no seu provedor"
    echo ""
    echo "2️⃣ ADICIONAR VARIÁVEIS DE AMBIENTE:"
    echo "   • No Vercel: Settings → Environment Variables"
    echo "   • Adicione as chaves Stripe e NextAuth"
    echo ""
    echo "3️⃣ TESTAR:"
    echo "   • Acesse: $DEPLOY_URL"
    echo "   • Teste login: $DEPLOY_URL/login"
    echo "   • Teste checkout"
    echo ""
    echo "📚 GUIAS DETALHADOS:"
    echo "   • QUICK_START.md - Guia completo"
    echo "   • DEPLOY.md - Instruções detalhadas"
    echo ""
    echo "✅ Script concluído com sucesso!"
else
    echo "⚠️  Deploy pode ter sido feito, mas não consegui capturar a URL."
    echo "Verifique em: https://vercel.com/dashboard"
fi
