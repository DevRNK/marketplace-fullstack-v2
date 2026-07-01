# Despliegue del backend en Railway

Esta guia explica como desplegar solo el backend en Railway manteniendo la base de datos actual y el frontend en Vercel.

## Requisitos previos

* Tener el proyecto subido a GitHub.
* Tener una cuenta en Railway.
* Tener disponibles las variables de entorno de la base de datos MySQL.
* Tener desplegado o preparado el frontend en Vercel.

## 1. Crear el servicio en Railway

1. Entra a [Railway](https://railway.app/).
2. Crea un nuevo proyecto con `New Project`.
3. Selecciona `Deploy from GitHub repo`.
4. Elige el repositorio del marketplace.
5. Si Railway pregunta que carpeta desplegar, selecciona `backend-marketplace`.

Si no aparece esa opcion durante la creacion, entra al servicio creado y configura:

```txt
Settings -> Source -> Root Directory -> backend-marketplace
```

Esto es importante porque el repositorio tiene frontend y backend separados. Railway debe instalar y ejecutar el `package.json` que esta dentro de `backend-marketplace`.

## 2. Configurar variables de entorno

En Railway, entra al servicio del backend y abre:

```txt
Variables
```

Agrega estas variables:

```env
DB_HOST=TU_HOST_DE_MYSQL
DB_PORT=TU_PUERTO_DE_MYSQL
DB_NAME=railway
DB_USER=root
DB_PASSWORD=TU_PASSWORD_DE_MYSQL
JWT_SECRET=TU_SECRETO_JWT
FRONTEND_URL=https://tu-frontend.vercel.app
```

No necesitas agregar `PORT` en Railway. Railway lo genera automaticamente y el backend ya esta preparado para usarlo con `process.env.PORT`.

Para desarrollo local si puedes mantener:

```env
PORT=3001
FRONTEND_URL=http://localhost:3000
```

## 3. Verificar comandos de Railway

El backend ya tiene los scripts necesarios en `backend-marketplace/package.json`:

```json
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  }
}
```

Railway usara `npm start` para iniciar el servidor. Tambien se incluye `backend-marketplace/railway.json` para dejar explicito el comando de inicio y el healthcheck.

## 4. Generar dominio publico

Cuando el deploy termine:

1. Entra al servicio del backend.
2. Abre `Settings`.
3. Busca `Networking`.
4. Presiona `Generate Domain`.

Railway generara una URL similar a:

```txt
https://tu-backend.up.railway.app
```

Prueba la API abriendo esa URL en el navegador. Deberias ver:

```json
{
  "message": "API Marketplace funcionando"
}
```

## 5. Actualizar el frontend en Vercel

En Vercel, entra al proyecto del frontend y abre:

```txt
Settings -> Environment Variables
```

Actualiza o crea esta variable:

```env
NEXT_PUBLIC_API_URL=https://tu-backend.up.railway.app/api
```

Luego vuelve a desplegar el frontend desde Vercel para que tome la nueva variable.

## 6. Ajustar CORS del backend

En Railway, `FRONTEND_URL` debe ser exactamente la URL publica del frontend en Vercel, por ejemplo:

```env
FRONTEND_URL=https://mi-marketplace.vercel.app
```

Si esta variable queda con `http://localhost:3000`, el frontend desplegado no podra consumir correctamente el backend por CORS.

## 7. Checklist final

* `Root Directory` del servicio Railway: `backend-marketplace`.
* `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD` configurados en Railway.
* `JWT_SECRET` configurado en Railway.
* `FRONTEND_URL` en Railway apunta al dominio de Vercel.
* `NEXT_PUBLIC_API_URL` en Vercel apunta a `https://tu-backend.up.railway.app/api`.
* El backend responde correctamente en `/`.
* El frontend fue redeployado despues de cambiar `NEXT_PUBLIC_API_URL`.

## Problemas comunes

### Railway no encuentra el backend

Revisa que el `Root Directory` sea:

```txt
backend-marketplace
```

### Error de CORS

Revisa que `FRONTEND_URL` sea la URL exacta del frontend en Vercel, sin `/` final.

### Error de conexion a MySQL

Revisa `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD`. Si la base de datos esta en Railway, usa los datos publicos TCP si el backend esta en otro proyecto o proveedor.

### El frontend sigue llamando al backend anterior

Actualiza `NEXT_PUBLIC_API_URL` en Vercel y ejecuta un redeploy del frontend.
