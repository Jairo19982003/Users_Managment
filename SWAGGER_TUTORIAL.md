# Tutorial de Uso de Swagger

## ¿Qué es Swagger?

Swagger es una herramienta que permite documentar, diseñar, construir y consumir APIs REST. Proporciona una interfaz web interactiva para explorar y probar los endpoints de la API.

## Acceso a la Documentación de Swagger

Una vez que el servidor esté en ejecución, puedes acceder a la documentación de Swagger en:

```
http://localhost:3000/api-docs
```

## Navegación por la Interfaz de Swagger

1. **Página Principal**: Al acceder a la URL, verás una lista de todos los endpoints disponibles agrupados por módulos.

2. **Endpoints**: Cada endpoint muestra:
   - Método HTTP (GET, POST, PUT, DELETE)
   - Ruta del endpoint
   - Descripción breve
   - Descripción detallada
   - Parámetros requeridos
   - Cuerpo de la solicitud (si aplica)
   - Códigos de respuesta posibles

## Cómo Probar los Endpoints

1. **Expandir un Endpoint**: Haz clic en el endpoint que deseas probar para expandirlo.

2. **Autorización**: 
   - Si el endpoint requiere autenticación, haz clic en el botón "Authorize" en la esquina superior derecha.
   - Ingresa tu token JWT en el formato: `Bearer <tu_token>`
   - Haz clic en "Authorize" y luego en "Close"

3. **Parámetros**: 
   - Completa los parámetros requeridos en los campos correspondientes.
   - Para el cuerpo de la solicitud (request body), puedes usar el editor JSON o el formulario.

4. **Ejecutar**: 
   - Haz clic en el botón "Execute" para enviar la solicitud.
   - Verás la respuesta del servidor en la sección "Responses".

## Ejemplo Práctico: Registro de Usuario

1. Expande el endpoint `POST /api/auth/register`
2. En el campo "RequestBody", ingresa los datos del usuario:
   ```json
   {
     "email": "usuario@example.com",
     "password": "Contraseña123!",
     "role": "user"
   }
   ```
3. Haz clic en "Execute"
4. Observa la respuesta, que incluirá el token JWT

## Ejemplo Práctico: Inicio de Sesión

1. Expande el endpoint `POST /api/auth/login`
2. En el campo "RequestBody", ingresa las credenciales:
   ```json
   {
     "email": "usuario@example.com",
     "password": "Contraseña123!"
   }
   ```
3. Haz clic en "Execute"
4. Copia el token JWT de la respuesta

## Uso del Token JWT

1. Haz clic en el botón "Authorize" en la esquina superior derecha
2. En el campo "Value", ingresa: `Bearer <tu_token_copiado>`
3. Haz clic en "Authorize" y luego en "Close"
4. Ahora puedes probar endpoints protegidos como `GET /api/users`

## Consejos Útiles

- **Actualización**: La documentación se actualiza automáticamente cuando modificas las definiciones en el código.
- **Exportar**: Puedes exportar la documentación en diferentes formatos desde la interfaz de Swagger.
- **Pruebas**: Usa Swagger principalmente para pruebas y desarrollo. Para producción, considera herramientas más especializadas.