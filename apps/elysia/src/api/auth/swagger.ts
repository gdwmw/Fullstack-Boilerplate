import { DocumentDecoration } from "elysia";

export const docs = (label: string): Record<"changePassword" | "login" | "logout" | "me" | "refresh" | "register", DocumentDecoration> => {
  const bearerSecurity = [{ bearerAuth: [] }];

  return {
    changePassword: {
      description: "change the password of the currently authenticated user",
      requestBody: {
        content: {
          "application/json": {
            schema: {
              properties: {
                newPassword: {
                  description: "At least 8 characters, including an uppercase letter, a number, and a symbol (!@#$%^&*).",
                  example: "NewSecret456!",
                  maxLength: 72,
                  minLength: 8,
                  type: "string",
                },
                oldPassword: { example: "John*123", minLength: 1, type: "string" },
              },
              required: ["oldPassword", "newPassword"],
              type: "object",
            },
          },
        },
        required: true,
      },
      responses: {
        200: { description: "password changed successfully" },
        401: { description: "current password is invalid" },
      },
      security: bearerSecurity,
      summary: "change password",
      tags: [label.toLowerCase()],
    },

    login: {
      description: "authenticate with an email address or username and receive access and refresh tokens",
      requestBody: {
        content: {
          "application/json": {
            schema: {
              properties: {
                identifier: { example: "john.doe@example.com", type: "string" },
                method: { enum: ["email", "username"], example: "email", type: "string" },
                password: { example: "John*123", minLength: 1, type: "string" },
              },
              required: ["identifier", "method", "password"],
              type: "object",
            },
          },
        },
        required: true,
      },
      responses: {
        200: { description: "login successful" },
        401: { description: "email/username or password is invalid" },
      },
      summary: "login",
      tags: [label.toLowerCase()],
    },

    logout: {
      description: "log out the current session. An access token is optional; if supplied, it is added to the blocklist.",
      responses: {
        200: { description: "logout successful" },
      },
      security: bearerSecurity,
      summary: "logout",
      tags: [label.toLowerCase()],
    },

    me: {
      description: "get the profile of the currently authenticated user",
      responses: {
        200: { description: "user profile retrieved successfully" },
        401: { description: "access token is invalid or missing" },
        404: { description: "user not found" },
      },
      security: bearerSecurity,
      summary: "get current user",
      tags: [label.toLowerCase()],
    },

    refresh: {
      description: "exchange a valid refresh token for a new access and refresh token pair",
      requestBody: {
        content: {
          "application/json": {
            schema: {
              properties: {
                refreshToken: { example: "<refresh-token>", minLength: 1, type: "string" },
              },
              required: ["refreshToken"],
              type: "object",
            },
          },
        },
        required: true,
      },
      responses: {
        200: { description: "tokens refreshed successfully" },
        401: { description: "refresh token is invalid, missing, or blocked" },
        404: { description: "user not found" },
      },
      summary: "refresh tokens",
      tags: [label.toLowerCase()],
    },

    register: {
      description: "register a user and receive access and refresh tokens",
      requestBody: {
        content: {
          "application/json": {
            schema: {
              properties: {
                email: { example: "john.doe@example.com", format: "email", type: "string" },
                name: { example: "John Doe", minLength: 3, type: "string" },
                password: {
                  description: "At least 8 characters, including an uppercase letter, a number, and a symbol (!@#$%^&*).",
                  example: "John*123",
                  maxLength: 72,
                  minLength: 8,
                  type: "string",
                },
                phone: { example: "08123456789", minLength: 10, type: "string" },
                role: { default: "user", enum: ["user", "admin"], example: "user", type: "string" },
                username: { example: "johndoe", minLength: 4, type: "string" },
              },
              required: ["name", "email", "password", "phone", "username"],
              type: "object",
            },
          },
        },
        required: true,
      },
      responses: {
        200: { description: "registration successful" },
        409: { description: "email or username already exists" },
      },
      summary: "register",
      tags: [label.toLowerCase()],
    },
  };
};
