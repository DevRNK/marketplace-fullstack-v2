# Mini Marketplace Fullstack

Aplicacion fullstack para gestionar un mini marketplace con catalogo de productos, categorias, autenticacion JWT y administracion por roles.

## Descripcion

El proyecto esta dividido en dos aplicaciones:

* `backend-marketplace`: API REST construida con Node.js, Express, Sequelize y MySQL.
* `frontend-marketplace`: interfaz web construida con Next.js, TypeScript y Tailwind CSS.

El backend expone endpoints para autenticacion, productos y categorias. El frontend consume la API para mostrar el catalogo, filtrar productos por categoria y permitir que usuarios administradores gestionen productos desde el panel de administracion.

## Estructura del proyecto

```txt
lab16-marketplace
|-- backend-marketplace
|   |-- src
|   |   |-- config
|   |   |-- controllers
|   |   |-- middlewares
|   |   |-- models
|   |   |-- routes
|   |   |-- app.js
|   |   `-- server.js
|   |-- .env.example
|   |-- package.json
|   `-- railway.json
|
`-- frontend-marketplace
    |-- src
    |   |-- app
    |   |-- components
    |   |-- lib
    |   |-- types
    |   `-- proxy.ts
    |-- .env.local.example
    `-- package.json
```

## Tecnologias

### Backend

* Node.js
* Express
* Sequelize ORM
* MySQL
* JWT
* BcryptJS
* CORS
* Railway

### Frontend

* Next.js
* TypeScript
* Tailwind CSS
* App Router
* Vercel

## Funcionalidades

* Listado de productos.
* Detalle individual de producto.
* Filtro de productos por categoria.
* Registro de usuarios con rol `CUSTOMER`.
* Inicio de sesion con JWT.
* Validacion de sesion y rol.
* Panel de administracion para usuarios `ADMIN`.
* Creacion, edicion y eliminacion de productos.
* Gestion de productos con categoria e imagen.
* Configuracion de CORS para conectar frontend y backend desplegados.

## Roles

| Rol      | Permisos                                                                          |
| -------- | --------------------------------------------------------------------------------- |
| CUSTOMER | Puede navegar en el catalogo y ver el detalle de productos.                       |
| ADMIN    | Puede navegar en el catalogo, ver productos y administrar el CRUD desde `/admin`. |

## Variables de entorno

### Backend

Crea un archivo `.env` dentro de `backend-marketplace` para desarrollo local:

```env
DB_HOST=TU_HOST_DE_MYSQL
DB_PORT=TU_PUERTO_DE_MYSQL
DB_NAME=railway
DB_USER=root
DB_PASSWORD=TU_PASSWORD_DE_MYSQL
PORT=3001
FRONTEND_URL=http://localhost:3000
JWT_SECRET=TU_SECRETO_JWT
```

En produccion, Railway define `PORT` automaticamente. No es necesario configurarlo manualmente, aunque el proyecto mantiene `3001` como puerto por defecto para desarrollo local.

### Frontend

Crea un archivo `.env.local` dentro de `frontend-marketplace`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

Cuando el backend este desplegado en Railway, actualiza esta variable en Vercel con la URL publica del backend:

```env
NEXT_PUBLIC_API_URL=https://tu-backend.up.railway.app/api
```

## Instalacion y ejecucion local

### Backend

```bash
cd backend-marketplace
npm install
npm run dev
```

API local:

```txt
http://localhost:3001
```

### Frontend

```bash
cd frontend-marketplace
npm install
npm run dev
```

Aplicacion local:

```txt
http://localhost:3000
```

## Endpoints principales

```txt
GET    /api/products
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id

GET    /api/categories
POST   /api/categories

POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
```

## Despliegue

* Backend: Railway.
* Base de datos: MySQL desplegado externamente.
* Frontend: Vercel.

Guia detallada para desplegar el backend: [`DEPLOY_BACKEND_RAILWAY.md`](./DEPLOY_BACKEND_RAILWAY.md).

## Credenciales de prueba

### Usuario ADMIN

```txt
Correo: admin@marketplace.com
Contrasena: Admin123
```

### Usuario CUSTOMER

```txt
Correo: customer@marketplace.com
Contrasena: Customer123
```

## Autor

Desarrollado por **Ronaldo Meza**.
