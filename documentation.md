# Documentación Técnica del Proyecto Backend REST API

## Descripción General

Este proyecto implementa una API REST completa con autenticación JWT y control de acceso basado en roles utilizando Node.js, Express y Supabase como base de datos. La arquitectura sigue un patrón modular que facilita el mantenimiento y la escalabilidad.

## Arquitectura del Sistema

### Patrón de Arquitectura

El proyecto sigue una arquitectura modular basada en el patrón MVC (Model-View-Controller) adaptado para APIs REST:

```
Cliente -> Rutas -> Controladores -> Servicios -> Modelos -> Base de Datos
                    ↑
                Middleware
```

### Estructura de Directorios

```
src/
├── config/              # Configuración de la aplicación
├── middleware/          # Middleware de autenticación y autorización
├── modules/             # Módulos funcionales de la aplicación
│   ├── auth/            # Módulo de autenticación
│   └── users/           # Módulo de gestión de usuarios
├── models/              # Modelos de datos
├── utils/               # Utilidades y funciones auxiliares
├── app.js               # Configuración principal de Express
└── server.js            # Punto de entrada del servidor
```

## Componentes Principales

### 1. Configuración (config/)

#### database.js
- Establece la conexión con Supabase
- Utiliza las credenciales del archivo `.env`
- Exporta el cliente de Supabase para uso en toda la aplicación

#### swagger.js
- Configura la documentación de la API con Swagger
- Define la estructura OpenAPI 3.0
- Especifica los esquemas de seguridad

### 2. Middleware (middleware/)

#### auth.js
- Verifica la validez de los tokens JWT
- Extrae el usuario del token y lo agrega al objeto `req`
- Maneja errores de autenticación (token expirado, inválido, etc.)

#### roleCheck.js
- Verifica que el usuario tenga el rol de administrador
- Se utiliza para proteger rutas sensibles
- Obtiene la información del usuario desde la base de datos

### 3. Módulo de Autenticación (modules/auth/)

#### auth.routes.js
- Define las rutas para registro, inicio de sesión y verificación de token
- Aplica middleware de autenticación donde es necesario
- Incluye documentación Swagger para cada endpoint

#### auth.controller.js
- Maneja las solicitudes HTTP
- Llama a los servicios correspondientes
- Retorna respuestas JSON estructuradas

#### auth.service.js
- Contiene la lógica de negocio para autenticación
- Hashea contraseñas con bcrypt
- Genera y verifica tokens JWT
- Interactúa con el modelo de usuario

### 4. Módulo de Usuarios (modules/users/)

#### users.routes.js
- Define las rutas CRUD para gestión de usuarios
- Aplica middleware de autenticación a todas las rutas
- Aplica middleware de verificación de rol de administrador para rutas sensibles

#### users.controller.js
- Maneja las solicitudes HTTP para operaciones de usuarios
- Implementa validaciones de seguridad (no autoeliminación, etc.)
- Retorna respuestas JSON estructuradas

#### users.service.js
- Contiene la lógica de negocio para operaciones de usuarios
- Hashea contraseñas cuando se actualizan
- Remueve contraseñas de las respuestas
- Interactúa con el modelo de usuario

### 5. Modelos (models/)

#### User.js
- Define el modelo de usuario
- Implementa métodos para operaciones CRUD
- Se comunica directamente con la base de datos Supabase
- Maneja errores de base de datos

### 6. Utilidades (utils/)

#### passwordUtils.js
- Funciones para hashear y verificar contraseñas
- Validación de fortaleza de contraseñas
- Generación de contraseñas seguras
- Utiliza bcrypt para operaciones criptográficas

### 7. Aplicación Principal (app.js)

- Configura Express y middleware
- Monta las rutas de los módulos
- Configura Swagger UI
- Implementa manejo de errores global
- Aplica seguridad con Helmet y CORS

### 8. Servidor (server.js)

- Punto de entrada de la aplicación
- Inicia el servidor Express
- Maneja señales de cierre graceful

## Flujo de Trabajo

### Registro de Usuario

1. Cliente envía solicitud POST a `/api/auth/register`
2. Ruta llama al controlador `AuthController.register`
3. Controlador llama al servicio `AuthService.register`
4. Servicio:
   - Verifica que el usuario no exista
   - Valida la fortaleza de la contraseña
   - Hashea la contraseña
   - Crea el usuario en la base de datos
   - Genera un token JWT
5. Controlador retorna respuesta con usuario y token

### Inicio de Sesión

1. Cliente envía solicitud POST a `/api/auth/login`
2. Ruta llama al controlador `AuthController.login`
3. Controlador llama al servicio `AuthService.login`
4. Servicio:
   - Verifica que el usuario exista
   - Verifica la contraseña
   - Genera un token JWT
5. Controlador retorna respuesta con usuario y token

### Acceso a Rutas Protegidas

1. Cliente envía solicitud con header `Authorization: Bearer <token>`
2. Middleware `auth` verifica el token
3. Si es válido, agrega el usuario al objeto `req` y continúa
4. Ruta llama al controlador correspondiente
5. Controlador procesa la solicitud y retorna respuesta

### Verificación de Rol de Administrador

1. Middleware `auth` verifica el token (si aplica)
2. Middleware `checkAdmin` verifica el rol del usuario
3. Obtiene la información del usuario desde la base de datos
4. Verifica que el rol sea "admin"
5. Si es admin, permite continuar; si no, retorna error 403

## Seguridad

### Autenticación JWT

- Tokens firmados con clave secreta
- Tiempo de expiración configurable
- Payload contiene ID, email y rol del usuario

### Contraseñas

- Hasheadas con bcrypt (10 rondas)
- Validación de fortaleza:
  - Mínimo 8 caracteres
  - Al menos una mayúscula
  - Al menos una minúscula
  - Al menos un número
  - Al menos un carácter especial

### Protección de Endpoints

- Middleware de autenticación para rutas protegidas
- Middleware de verificación de rol para rutas de administrador
- Validación de datos en todos los endpoints

### Seguridad HTTP

- Helmet para protección de cabeceras
- CORS configurado
- Limitación de tasa de solicitudes
- Manejo seguro de errores (no se exponen detalles internos)

## Base de Datos

### Estructura de la Tabla de Usuarios

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Integración con Supabase

- Uso del cliente oficial de Supabase para JavaScript
- Conexión configurada con variables de entorno
- Manejo de errores de base de datos
- Uso de métodos async/await para operaciones

## API Endpoints

### Autenticación

- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/verify` - Verificar token

### Usuarios

- `GET /api/users` - Obtener todos los usuarios (solo admin)
- `GET /api/users/:id` - Obtener usuario por ID
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario (solo admin)

## Manejo de Errores

La aplicación implementa un manejo de errores consistente:

1. **Errores de Validación**: 400 Bad Request
2. **Errores de Autenticación**: 401 Unauthorized
3. **Errores de Autorización**: 403 Forbidden
4. **Recursos No Encontrados**: 404 Not Found
5. **Errores del Servidor**: 500 Internal Server Error

## Configuración del Entorno

### Variables de Entorno (.env)

```env
# Configuración del servidor
PORT=300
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

## Despliegue

### Requisitos del Sistema

- Node.js >= 14.x
- npm o yarn
- Acceso a base de datos Supabase

### Instalación

```bash
npm install
```

### Ejecución

```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## Pruebas

El sistema incluye validaciones en todos los niveles:

1. **Validación de Datos**: En controladores y servicios
2. **Validación de Seguridad**: Middleware de autenticación y autorización
3. **Validación de Base de Datos**: Manejo de errores de Supabase
4. **Validación de Contraseñas**: Fortaleza y hasheo

## Extensibilidad

La arquitectura modular facilita la extensión del sistema:

1. **Agregar Nuevo Módulo**:
   - Crear directorio en `modules/`
   - Implementar rutas, controladores y servicios
   - Montar rutas en `app.js`

2. **Agregar Nuevo Modelo**:
   - Crear archivo en `models/`
   - Implementar métodos CRUD
   - Utilizar en servicios correspondientes

3. **Agregar Nuevo Middleware**:
   - Crear archivo en `middleware/`
   - Implementar lógica de middleware
   - Aplicar a rutas necesarias

## Consideraciones de Rendimiento

1. **Caching**: Se puede implementar caching para datos frecuentes
2. **Paginación**: Para resultados grandes en endpoints de listado
3. **Indexación**: En base de datos para consultas frecuentes
4. **Compresión**: De respuestas HTTP para reducir tamaño de datos

## Mantenimiento

1. **Logs**: Implementar sistema de logging para seguimiento
2. **Monitoreo**: Integrar herramientas de monitoreo de salud del sistema
3. **Backups**: Configurar backups automáticos de la base de datos
4. **Actualizaciones**: Mantener dependencias actualizadas