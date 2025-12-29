const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

module.exports = function (app) {
  const options = {
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'Inventory & Rental Management API',
        version: '1.0.0',
        description: `
Inventory & Rental Management System API

Features:
- Staff authentication with JWT
- Inventory & category management
- Rental & return processing
- Client management

Authentication:
Send JWT token in request header:
x-auth-token: <your_token>
        `
      },
      servers: [
        {
          url: 'http://localhost:3000',
          description: 'Development server'
        }
      ],
      tags: [
        { name: "Auth", description: "Authentication & authorization" },
        { name: "Categories", description: "Item categories management" },
        { name: "Items", description: "Inventory items" },
        { name: "Clients", description: "Clients management" },
        { name: "Rentals", description: "Rental transactions" },
        { name: "Returns", description: "Return processing" },
        { name: "Staff", description: "Staff management" }
      ],
      security: [
        {
          xAuthToken: []
        }
      ],
      components: {
        schemas: {
          LoginResponse: {
            type: "object",
            properties: {
              token: {
                type: "string",
                description: "JWT token to access protected routes",
                example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              }
            }
          },
          Category: {
            type: "object",
            properties: {
              _id: { type: "string", example: "64ffb1c2a3f4a2b1c2d3e4f5" },
              name: { type: "string", example: "Electronics" }
            }
          },
          Item: {
            type: "object",
            properties: {
              _id: { type: "string", example: "6500a1b2c3d4e5f678901234" },
              name: { type: "string", example: "Laptop" },
              category: {
                type: "object",
                properties: {
                  _id: { type: "string", example: "64ffb1c2a3f4a2b1c2d3e4f5" },
                  name: { type: "string", example: "Electronics" }
                }
              },
              stockCount: { type: "integer", example: 10 },
              dailyRate: { type: "number", example: 50 }
            }
          },
          Rental: {
            type: "object",
            properties: {
              _id: { type: "string", example: "6500a1b2c3d4e5f678901234" },
              client: {
                type: "object",
                properties: {
                  _id: { type: "string", example: "64ffb1c2a3f4a2b1c2d3e4f5" },
                  name: { type: "string", example: "John Doe" },
                  phone: { type: "string", example: "+1234567890" },
                  isPremium: { type: "boolean", example: true }
                }
              },
              item: {
                type: "object",
                properties: {
                  _id: { type: "string", example: "6500a1b2c3d4e5f678901234" },
                  name: { type: "string", example: "Laptop" },
                  dailyRate: { type: "number", example: 50 }
                }
              },
              dateOut: { type: "string", format: "date-time", example: "2025-12-29T09:00:00Z" },
              dateReturned: { type: "string", format: "date-time", example: "2025-12-30T09:00:00Z" },
              rentalFee: { type: "number", example: 100 }
            }
          },
          Client: {
            type: "object",
            properties: {
              _id: { type: "string", example: "64ffb1c2a3f4a2b1c2d3e4f5" },
              name: { type: "string", example: "Jane Doe" },
              isPremium: { type: "boolean", example: true },
              phone: { type: "string", example: "+1234567890" }
            }
          },
          Staff: {
            type: "object",
            properties: {
              _id: { type: "string", example: "64ffb1c2a3f4a2b1c2d3e4f5" },
              name: { type: "string", example: "Admin User" },
              email: { type: "string", example: "admin@example.com" }
            }
          }
        },
        securitySchemes: {
          xAuthToken: {
            type: "apiKey",
            in: "header",
            name: "x-auth-token"
          }
        }
      }
    },
    apis: ['./routes/*.js']
  };

  const swaggerSpec = swaggerJsdoc(options);

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
