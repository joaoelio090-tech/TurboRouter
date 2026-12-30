@echo off
REM TurboRouter: instalador para Windows (Prompt de Comando)
REM Uso: curl -L -o install.bat https://raw.githubusercontent.com/joaoelio090-tech/TurboRouter/main/install.bat && install.bat
setlocal EnableDelayedExpansion
set "REPO=https://github.com/joaoelio090-tech/TurboRouter/archive/refs/heads/main.zip"
set "DIR=%USERPROFILE%\TurboRouter"
set "ZIP=%TEMP%\turborouter.zip"
set "BACKUP=%TEMP%\turborouter-data"

echo.
echo TurboRouter - instalacao
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo Node.js nao encontrado. Tentando instalar com winget...
  where winget >nul 2>&1 && winget install -e --id OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
  where node >nul 2>&1
  if errorlevel 1 (
    echo Nao foi possivel instalar o Node.js automaticamente.
    echo Instale a versao LTS em https://nodejs.org, feche este terminal e rode de novo.
    pause & exit /b 1
  )
)
for /f %%v in ('node -p "process.versions.node.split('.')[0]"') do set "NODE_MAJOR=%%v"
if %NODE_MAJOR% LSS 18 (
  echo Node.js %NODE_MAJOR% encontrado. Necessario versao 18 ou superior.
  pause & exit /b 1
)
echo Node.js OK

echo Baixando TurboRouter...
curl -L -f -o "%ZIP%" "%REPO%"
if errorlevel 1 ( echo Falha ao baixar o projeto. Verifique a conexao. & pause & exit /b 1 )

if exist "%TEMP%\TurboRouter-main" rmdir /s /q "%TEMP%\TurboRouter-main"
tar -xf "%ZIP%" -C "%TEMP%"
if not exist "%TEMP%\TurboRouter-main" ( echo Falha ao extrair o projeto. & pause & exit /b 1 )
set "SRC=%TEMP%\TurboRouter-main"

if exist "%DIR%\data" (
  if exist "%BACKUP%" rmdir /s /q "%BACKUP%"
  xcopy /e /i /y "%DIR%\data" "%BACKUP%" >nul
)
if exist "%DIR%" rmdir /s /q "%DIR%"
move "%SRC%" "%DIR%" >nul
if exist "%BACKUP%" (
  xcopy /e /i /y "%BACKUP%" "%DIR%\data" >nul
  rmdir /s /q "%BACKUP%"
)
del /q "%ZIP%" 2>nul

echo Iniciando servidor...
start "TurboRouter" /D "%DIR%" cmd /k node server.js
timeout /t 2 /nobreak >nul
start "" http://localhost:2942

echo.
echo Pronto. Painel: http://localhost:2942
echo Senha padrao: 12345678 (troque em Configuracoes).
echo Pasta: %DIR%
echo Para iniciar depois: cd para a pasta e rode  npm start
echo.
pause
