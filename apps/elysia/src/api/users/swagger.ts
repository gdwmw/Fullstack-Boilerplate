import { DocumentDecoration } from "elysia";

export const docs = (label: string): Record<"delete" | "getAll" | "getById" | "update" | "updateImage", DocumentDecoration> => {
  const idParameter = {
    in: "path",
    name: "id",
    required: true,
    schema: { example: "550e8400-e29b-41d4-a716-446655440000", format: "uuid", type: "string" },
  } as const;

  return {
    delete: {
      description: "delete a user by ID",
      parameters: [idParameter],
      responses: {
        200: { description: "user deleted successfully" },
        404: { description: "user not found" },
      },
      security: [{ bearerAuth: [] }],
      summary: "delete user",
      tags: [label.toLowerCase()],
    },

    getAll: {
      description: "get all users",
      parameters: [
        {
          description: "page number for pagination.",
          in: "query",
          name: "page",
          schema: { default: 1, example: 1, minimum: 1, type: "integer" },
        },
        {
          description: "maximum number of users to return per page.",
          in: "query",
          name: "pageSize",
          schema: { default: 50, example: 50, maximum: 100, minimum: 1, type: "integer" },
        },
      ],
      responses: {
        200: { description: "users retrieved successfully" },
      },
      security: [{ bearerAuth: [] }],
      summary: "get all users",
      tags: [label.toLowerCase()],
    },

    getById: {
      description: "get a user by ID",
      parameters: [idParameter],
      responses: {
        200: { description: "user retrieved successfully" },
        404: { description: "user not found" },
      },
      security: [{ bearerAuth: [] }],
      summary: "get user by ID",
      tags: [label.toLowerCase()],
    },

    update: {
      description: "update a user by ID",
      parameters: [idParameter],
      requestBody: {
        content: {
          "application/json": {
            schema: {
              properties: {
                email: { example: "john.doe@example.com", format: "email", type: "string" },
                imageId: { example: "550e8400-e29b-41d4-a716-446655440001", format: "uuid", nullable: true, type: "string" },
                name: { example: "John Doe", minLength: 3, type: "string" },
                phone: { example: "08123456789", minLength: 10, type: "string" },
                role: { enum: ["user", "admin"], example: "user", type: "string" },
                username: { example: "johndoe", minLength: 4, type: "string" },
              },
              required: ["name", "email", "phone", "username"],
              type: "object",
            },
          },
        },
        required: true,
      },
      responses: {
        200: { description: "user updated successfully" },
        404: { description: "user not found" },
      },
      security: [{ bearerAuth: [] }],
      summary: "update user",
      tags: [label.toLowerCase()],
    },

    updateImage: {
      description: "update a user's image by ID",
      parameters: [idParameter],
      requestBody: {
        content: {
          "multipart/form-data": {
            schema: {
              properties: {
                file: {
                  description: "File to upload (maximum size: 10 MB).",
                  format: "binary",
                  maxLength: 10485760,
                  type: "string",
                },
              },
              required: ["file"],
              type: "object",
            },
          },
        },
        required: true,
      },
      responses: {
        200: { description: "user image updated successfully" },
        404: { description: "user not found" },
      },
      security: [{ bearerAuth: [] }],
      summary: "update user image",
      tags: [label.toLowerCase()],
    },
  };
};
