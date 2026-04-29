@echo off
echo =====================================
echo Reality Show - Iniciando Servidor
echo =====================================
echo.

REM Verificar se Node.js está instalado
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ ERRO: Node.js não está instalado!
    echo Baixe em: https://nodejs.org
    pause
    exit /b 1
)

REM Verificar se dependências estão instaladas
if not exist "node_modules" (
    echo 📦 Instalando dependências...
    call npm install
)

echo.
echo ✅ Iniciando servidor...
echo.
echo 🌐 Servidor em: http://localhost:3000
echo 📝 Para parar, pressione CTRL+C
echo.

call npm start

pause
