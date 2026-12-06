#!/usr/bin/env bash
set -e

echo "Criando diretórios do projeto..."
mkdir -p src dist

echo "Inicializando o package.json..."
npm init -y

echo "Instalando o prompt-sync..."
npm install prompt-sync

echo "Instalando dependências de desenvolvimento (TypeScript e @types)..."
npm install -D typescript @types/node @types/prompt-sync

echo "Criando o arquivo tsconfig.json..."
npx tsc --init

echo ""
echo "======================================="
echo "Ambiente configurado com sucesso!"
echo "======================================="
