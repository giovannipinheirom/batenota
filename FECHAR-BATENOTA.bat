@echo off
title Batenota - desligar
cd /d "%~dp0"
docker compose --env-file deploy/.env.local -f deploy/docker-compose.yml -f deploy/docker-compose.local.yml -f deploy/docker-compose.teste.yml down
echo.
echo Batenota desligada. Seus dados de teste continuam salvos.
pause
