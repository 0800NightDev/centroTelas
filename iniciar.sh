#!/bin/bash
echo "Configurando el entorno de Node.js..."
export PATH="$PWD/node-env/node-v20.12.2-linux-x64/bin:$PATH"

echo "Verificando e instalando dependencias..."
npm install

echo "Iniciando el servidor de Centro de Telas..."
npm run dev
