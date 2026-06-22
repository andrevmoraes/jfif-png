@echo off
REM Conversor JFIF para PNG - Versão Windows
echo.
echo ========================================
echo   Conversor JFIF para PNG
echo ========================================
echo.

REM Verificar se Python está instalado
python --version >nul 2>&1
if errorlevel 1 (
    echo Erro: Python nao foi encontrado!
    echo Instale Python em: https://www.python.org
    pause
    exit /b 1
)

REM Instalar Pillow se necessário
echo Verificando dependencias...
pip list | find "Pillow" >nul
if errorlevel 1 (
    echo Instalando Pillow...
    pip install pillow >nul
    echo Pillow instalado com sucesso!
)

REM Executar o conversor
echo.
python converter.py
echo.
pause
