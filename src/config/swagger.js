// Configuración de Swagger
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API REST con Node.js, Express y Supabase',
      version: '1.0.0',
      description: 'Documentación de la API para el backend con autenticación JWT y control de acceso basado en roles',
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Servidor de desarrollo',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/modules/*/routes.js'], // Rutas donde se encuentran las definiciones de Swagger
};

const specs = swaggerJsdoc(options);

module.exports = specs;