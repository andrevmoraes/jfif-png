@echo off
cls
echo.
echo ========================================
echo   Conversor JFIF para PNG - Web App
echo ========================================
echo.

REM Verificar se Node.js está instalado
node --version >nul 2>&1
if errorlevel 1 (
    echo Erro: Node.js nao foi encontrado!
    echo Instale em: https://nodejs.org
    pause
    exit /b 1
)

REM Verificar se dependências estão instaladas
if not exist "node_modules" (
    echo Instalando dependências...
    call npm install
    if errorlevel 1 (
        echo Erro ao instalar dependências!
        pause
        exit /b 1
    )
)

REM Iniciar servidor
echo.
echo ✓ Iniciando servidor...
echo ✓ Acesse: http://localhost:3000
echo.
echo Pressione Ctrl+C para parar o servidor
echo.

call npm start
