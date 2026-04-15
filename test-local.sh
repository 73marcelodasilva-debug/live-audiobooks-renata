#!/bin/bash

# Script para testar o app localmente antes de fazer deploy

echo "🔧 Testando app localmente..."
echo ""

# Verificar se Node está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Instale de: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js encontrado: $(node -v)"
echo "✅ npm encontrado: $(npm -v)"
echo ""

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

echo ""
echo "🎉 Instalação concluída!"
echo ""

echo "Para testar localmente:"
echo "Run: npm run dev"
echo ""
echo "Acesse: http://localhost:3000"
echo ""
echo "Credenciais de demo:"
echo "  Email: demo@renatapialarissi.com"
echo "  Senha: demo123"
echo ""
echo "Depois de testar, faça o deploy no Vercel seguindo QUICK_START.md"
