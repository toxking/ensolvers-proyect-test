#!/bin/bash

# Poner colores a la salida
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Starting the Note Taker application...${NC}"

# 1. Verificar si Docker está instalado
if ! [ -x "$(command -v docker)" ]; then
  echo -e "${RED}Error: Docker is not installed.${NC} Please install Docker to continue." >&2
  exit 1
fi

# 2. Verificar si Docker Compose está instalado (v1 o v2)
if ! [ -x "$(command -v docker-compose)" ] && ! [ -x "$(command -v docker compose)" ]; then
  echo -e "${RED}Error: Docker Compose is not installed.${NC} Please install Docker Compose (v1 or v2) to continue." >&2
  exit 1
fi

# Determinar el comando de Docker Compose
DOCKER_COMPOSE_CMD="docker compose"
if [ -x "$(command -v docker-compose)" ]; then
  DOCKER_COMPOSE_CMD="docker-compose"
fi

# 3. Levantar la base de datos PostgreSQL con Docker
echo -e "\n${YELLOW}Step 1/5: Starting PostgreSQL database with Docker...${NC}"
$DOCKER_COMPOSE_CMD up -d
if [ $? -ne 0 ]; then
    echo -e "${RED}Failed to start Docker containers.${NC}"
    exit 1
fi
echo -e "${GREEN}Database container started.${NC}"
echo -e "${YELLOW}Waiting 5 seconds for the database to initialize...${NC}"
sleep 5

# 4. Configurar el Backend (instalar dependencias y correr migraciones)
echo -e "\n${YELLOW}Step 2/5: Setting up Backend (installing dependencies)...${NC}"
cd backend
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}Backend npm install failed.${NC}"
    exit 1
fi

echo -e "\n${YELLOW}Step 3/5: Running database migrations...${NC}"
npm run migration:run
if [ $? -ne 0 ]; then
    echo -e "${RED}Database migrations failed.${NC}"
    exit 1
fi
echo -e "${GREEN}Migrations applied successfully.${NC}"

# 5. Iniciar el Backend en segundo plano
echo -e "\n${YELLOW}Step 4/5: Starting Backend server in the background...${NC}"
npm run start:dev &
BACKEND_PID=$!
cd ..

# 6. Configurar e iniciar el Frontend en primer plano
echo -e "\n${YELLOW}Step 5/5: Setting up and starting Frontend (this will open in your browser)...${NC}"
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}Frontend npm install failed.${NC}"
    # Matar el proceso del backend antes de salir
    kill $BACKEND_PID
    exit 1
fi

# Abrir el navegador (opcional, pero útil)
npm run dev -- --open
FRONTEND_PID=$!

# Función para limpiar los procesos al salir (Ctrl+C)
cleanup() {
    echo -e "\n\n${YELLOW}Stopping services...${NC}"
    kill $FRONTEND_PID
    kill $BACKEND_PID
    echo -e "${YELLOW}Stopping database container...${NC}"
    $DOCKER_COMPOSE_CMD down
    echo -e "${GREEN}Cleanup complete. Goodbye!${NC}"
    exit 0
}

# Atrapar la señal de interrupción (Ctrl+C)
trap cleanup SIGINT

# Esperar a que el frontend termine (normalmente por Ctrl+C)
wait $FRONTEND_PID