# Proyecto de Aplicación de Notas - Ensolvers

Esta es una aplicación web Full-Stack (SPA) que permite a los usuarios crear, gestionar, archivar y categorizar notas.

## Estructura del Proyecto

El repositorio está dividido en dos carpetas principales:

- `/backend`: Una API REST construida con **NestJS** (Node.js) y TypeScript.
- `/frontend`: Una Single Page Application (SPA) construida con **React** y TypeScript.

## 🚀 Cómo Ejecutar la Aplicación

Para levantar toda la aplicación (base de datos, backend y frontend) en un entorno Linux/macOS, solo necesitas ejecutar un comando.

### Requisitos Previos

Asegúrate de tener instaladas las siguientes herramientas:

- **Node.js**: `v18.17.0` (o superior)
- **npm**: `v9.6.7` (o superior)
- **Docker**: `v20.10.0` (o superior)
- **Docker Compose**: `v2.0.0` (o superior, ya sea `docker-compose` o `docker compose`)
- **Git**

### Instrucciones de Ejecución

1.  Clona este repositorio (o asegúrate de estar en la raíz del proyecto).
2.  Otorga permisos de ejecución al script:
    ```bash
    chmod +x run-app.sh
    ```
3.  Ejecuta el script:
    ```bash
    ./run-app.sh
    ```

### ¿Qué hace el script `run-app.sh`?

1.  Verifica que tengas Docker y Docker Compose instalados.
2.  Inicia un contenedor de **PostgreSQL** usando `docker-compose.yml`.
3.  Espera 5 segundos a que la base de datos se inicialice.
4.  Entra en la carpeta `backend`, instala las dependencias (`npm install`).
5.  Ejecuta las migraciones de **TypeORM** para crear las tablas (`notes`, `categories`, etc.).
6.  Inicia el servidor de backend en `http://localhost:3001` en segundo plano.
7.  Entra en la carpeta `frontend`, instala las dependencias (`npm install`).
8.  Inicia el servidor de desarrollo de frontend (`npm run dev`) y lo abre en tu navegador en `http://localhost:5173`.

Para detener toda la aplicación, simplemente presiona `Ctrl+C` en la terminal donde se está ejecutando el script. Esto detendrá el frontend, el backend y el contenedor de la base de datos.

## 🛠️ Tecnologías Utilizadas

### Backend (`/backend`)

- **Framework**: NestJS (`v10.0.0`)
- **Lenguaje**: TypeScript (`v5.1.3`)
- **ORM**: TypeORM (`v0.3.17`)
- **Base de Datos**: PostgreSQL (`v14-alpine` en Docker)
- **Validación**: `class-validator`, `class-transformer`

### Frontend (`/frontend`)

- **Framework/Librería**: React (`v18.2.0`)
- **Bundler**: Vite (`v5.0.0`)
- **Lenguaje**: TypeScript (`v5.2.2`)
- **Peticiones HTTP**: Axios (`v1.6.0`)

### Extras (No Requerido)

- **Login**: No implementado.
- **Deploy**: No implementado.
