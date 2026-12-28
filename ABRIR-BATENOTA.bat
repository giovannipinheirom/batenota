@echo off
title Batenota - teste local
cd /d "%~dp0"
docker info >nul 2>&1
if errorlevel 1 (
  echo.
  echo O Docker Desktop nao esta aberto.
  echo Abra o Docker Desktop, espere ele iniciar e clique aqui de novo.
  echo.
  pause
  exit /b 1
)
if not exist "deploy\.env.local" (
  echo Criando as senhas do sistema...
  docker run --rm -v "%cd%:/app" -w /app node:24-alpine node scripts/setup-env.mjs
  if errorlevel 1 goto erro
)
echo.
echo Montando a Batenota. A primeira vez demora: baixa e monta tudo.
echo Nao feche esta janela.
echo.
docker compose --env-file deploy/.env.local -f deploy/docker-compose.yml -f deploy/docker-compose.local.yml -f deploy/docker-compose.teste.yml up -d --build --remove-orphans --wait --wait-timeout 300
if errorlevel 1 goto erro
echo.
echo Pronto!
echo   Batenota:          http://localhost:4000/login?mode=signup
echo   Caixa de entrada:  http://localhost:8025
start "" "http://localhost:8025"
start "" "http://localhost:4000/login?mode=signup"
echo.
pause
exit /b 0
:erro
echo.
echo Algo deu errado. Tire um print desta janela.
echo.
pause
exit /b 1
