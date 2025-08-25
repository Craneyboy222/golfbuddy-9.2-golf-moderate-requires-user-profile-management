import swaggerJsDoc from 'swagger-jsdoc';

const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Enterprise Golf App API',
      version: '1.0.0',
      description: 'API documentation for the Enterprise Golf App',
    },
    servers: [
      {
        url: 'https://api.golfapp.com',
      },
    ],
    components: {
      securitySchemes: {
        OAuth2: {
          type: 'oauth2',
          flows: {
            authorizationCode: {
              authorizationUrl: 'https://auth.golfapp.com/oauth/authorize',
              tokenUrl: 'https://auth.golfapp.com/oauth/token',
              scopes: {
                'read:profile': 'Read user profile',
                'write:profile': 'Modify user profile',
                'read:matches': 'Read matchmaking data',
              },
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.ts'],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
export default swaggerDocs;