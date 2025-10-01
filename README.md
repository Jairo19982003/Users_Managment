# Backend REST API con Node.js, Express y Supabase

Este proyecto implementa una API REST con autenticación JWT y control de acceso basado en roles utilizando Node.js, Express y Supabase.

## Características

- Autenticación JWT
- Control de acceso basado en roles
- Documentación de API con Swagger
- Conexión con base de datos Supabase
- Contraseñas hasheadas con bcrypt
- Validación de datos
- Manejo de errores

## Requisitos Previos

- Node.js >= 14.x
- npm o yarn
- Cuenta en Supabase

## Instalación

1. Clonar el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd backend-supabase-api
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Configurar variables de entorno:
   - Copiar el archivo `.env.example` a `.env`
   - Actualizar los valores según tu configuración de Supabase

4. Iniciar el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```

5. Para producción:
   ```bash
   npm start
   ```

## Estructura del Proyecto

```
src/
├── config/
│   ├── database.js       # Configuración de la base de datos
│   └── swagger.js        # Configuración de Swagger
├── middleware/
│   ├── auth.js           # Middleware de autenticación JWT
│   └── roleCheck.js      # Middleware de verificación de roles
├── modules/
│   ├── auth/
│   │   ├── auth.routes.js      # Rutas de autenticación
│   │   ├── auth.controller.js  # Controlador de autenticación
│   │   └── auth.service.js     # Servicio de autenticación
│   └── users/
│       ├── users.routes.js     # Rutas de usuarios
│       ├── users.controller.js # Controlador de usuarios
│       └── users.service.js    # Servicio de usuarios
├── models/
│   └── User.js          # Modelo de usuario
├── utils/
│   └── passwordUtils.js # Utilidades para manejo de contraseñas
├── app.js               # Configuración de la aplicación Express
└── server.js            # Punto de entrada del servidor
```

## Endpoints de la API

### Autenticación

- `POST /api/auth/register` - Registrar un nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/verify` - Verificar token (requiere autenticación)

### Usuarios

- `GET /api/users` - Obtener todos los usuarios (solo administradores)
- `GET /api/users/:id` - Obtener usuario por ID
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario (solo administradores)

## Documentación de la API

La documentación de la API está disponible en:
```
http://localhost:3000/api-docs
```

También puedes consultar el tutorial de uso de Swagger en el archivo `SWAGGER_TUTORIAL.md`.

## Variables de Entorno

El proyecto utiliza las siguientes variables de entorno (archivo `.env`):

```env
# Configuración del servidor
PORT=3000
NODE_ENV=development

# Credenciales de Supabase
DB_HOST=aws-1-us-east-1.pooler.supabase.com
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres.kssxuhbdflfldjxszzxj
DB_PASSWORD=YR*r6E5!+6Thxqm

# Clave secreta para JWT
JWT_SECRET=mi_clave_secreta_super_segura
JWT_EXPIRES_IN=24h

# Configuración de CORS
CORS_ORIGIN=http://localhost:3000
```

## Roles de Usuario

- `user` - Usuario regular
- `admin` - Administrador (puede acceder a endpoints restringidos)

## Contraseñas

El sistema implementa las siguientes características para manejo de contraseñas:

1. Hasheo con bcrypt
2. Validación de fortaleza de contraseña:
   - Al menos 8 caracteres
   - Al menos una letra mayúscula
   - Al menos una letra minúscula
   - Al menos un número
   - Al menos un carácter especial
3. Generación de contraseñas seguras

## Seguridad

- Uso de Helmet para protección de cabeceras HTTP
- Implementación de CORS
- Limitación de tasa de solicitudes
- Validación y sanitización de datos
- Manejo seguro de errores

## Desarrollo

Para ejecutar el proyecto en modo desarrollo:
```bash
npm run dev
```

## Producción

Para ejecutar el proyecto en modo producción:
```bash
npm start
```

## Licencia

MIT