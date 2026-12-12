import swagger from "@elysiajs/swagger";

export const swaggerPlugin = swagger({
  documentation: {
    components: {
      securitySchemes: {
        bearerAuth: {
          bearerFormat: "JWT",
          scheme: "bearer",
          type: "http",
        },
      },
    },
    info: {
      description: "Fullstack boilerplate REST API built with Elysia.js, Prisma (PostgreSQL), Redis, and JWT authentication",
      title: "Fullstack Boilerplate API",
      version: "1.0.0",
    },
    tags: [
      { description: "register, login, refresh, logout, and password management", name: "authentication" },
      { description: "user profile and account management", name: "users" },
      { description: "file upload and management", name: "upload" },
      { description: "example CRUD endpoints", name: "examples" },
    ],
  },
  exclude: [/^\/uploads/, "/websocket"],
});
