#!/bin/bash
echo "====================================="
echo "Reality Show - Iniciando Servidor"
echo "====================================="
echo ""

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ ERRO: Node.js não está instalado!"
    echo "Baixe em: https://nodejs.org"
    exit 1
fi

# Verificar se dependências estão instaladas
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
fi

echo ""
echo "✅ Iniciando servidor..."
echo ""
echo "🌐 Servidor em: http://localhost:3000"
echo "📝 Para parar, pressione CTRL+C"
echo ""

npm start
