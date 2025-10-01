# Arquitectura Modular del Proyecto Backend

## Diagrama de Arquitectura

```mermaid
graph TD
    A[Aplicación Express] --> B[Configuración]
    A --> C[Middlewares]
    A --> D[Rutas]
    
    C --> C1[Autenticación JWT]
    C --> C2[Verificación de Rol]
    
    D --> D1[Auth Routes]
    D --> D2[Users Routes]
    
    D1 --> E[Auth Controller]
    D2 --> F[Users Controller]
    
    E --> G[Auth Service]
    F --> H[Users Service]
    
    G --> I[Supabase Client]
    H --> I
    
    I --> J[Base de Datos Supabase]
    
    E --> K[Modelos]
    F --> K
    
    A --> L[Swagger Docs]
```

## Estructura de Directorios Propuesta

```
src/
├── config/
│   └── database.js
├── middleware/
│   ├── auth.js
│   └── roleCheck.js
├── modules/
│   ├── auth/
│   │   ├── auth.routes.js
│   │   ├── auth.controller.js
│   │   └── auth.service.js
│   └── users/
│       ├── users.routes.js
│       ├── users.controller.js
│       └── users.service.js
├── models/
│   └── User.js
├── utils/
│   └── passwordUtils.js
├── app.js
└── server.js
```

## Beneficios de Esta Arquitectura

1. **Separación de preocupaciones**: Cada parte del sistema tiene una responsabilidad específica
2. **Facilidad de mantenimiento**: Cambios en una parte no afectan directamente a otras
3. **Escalabilidad**: Fácil de extender con nuevos módulos
4. **Reutilización de código**: Componentes pueden ser reutilizados donde sea necesario