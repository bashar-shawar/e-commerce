# E-commerce API

A learning project for building an e-commerce REST API with Node.js, Express, TypeScript, PostgreSQL, and Zod. The project currently provides product management endpoints, request validation, parameterized database queries, and centralized error responses.

## Current features

- List all products and retrieve one product by ID.
- Create, fully replace, partially update, and delete products.
- Validate request bodies and product IDs with Zod.
- Use a shared error handler for application errors, malformed JSON, and unexpected server errors.
- Define database tables and constraints in PostgreSQL.

The current HTTP API covers products. Although the database schema also defines users, carts, and orders, endpoints for those resources have not been added yet.

## Requirements

- Node.js and npm
- PostgreSQL

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file from the example:

   ```bash
   cp .env.example .env
   ```

3. Set `DATABASE_URL` in `.env` to point to your PostgreSQL database. `PORT` is optional and defaults to `3000`.

4. Build and start the application:

   ```bash
   npm run build
   npm start
   ```

The server initializes the database schema during startup. The SQL schema is in `src/database/schema.sql`.

## Development

The current scripts compile TypeScript to `dist` and watch the generated JavaScript. First build once:

```bash
npm run build
```

Then use two terminals:

```bash
npm run build:dev
```

```bash
npm run dev:server
```

## API

Base URL: `http://localhost:3000`

JSON request bodies must use the `Content-Type: application/json` header. Product IDs must be positive decimal integers.

### Health check

`GET /health`

Returns `200 OK` when the HTTP server is responding:

```json
{
  "status": "ok"
}
```

### List products

`GET /api/products`

Returns `200 OK` with an array of products:

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Apple",
      "description": "Fresh apples",
      "price": "2.50",
      "stock": 20
    }
  ]
}
```

PostgreSQL `NUMERIC` prices are returned by the `pg` driver as strings, for example `"2.50"`.

### Get a product

`GET /api/products/:id`

Returns `200 OK` with the product in `data`, or `404 PRODUCT_NOT_FOUND` if the ID does not exist.

Example: `GET /api/products/1`

### Create a product

`POST /api/products`

Required fields: `name`, `price`, and `stock`. `description` is optional and defaults to `null`.

Example request:

```json
{
  "name": "Apple",
  "description": "Fresh apples",
  "price": 2.5,
  "stock": 20
}
```

Returns `201 Created` with the created product in `data`.

### Replace a product

`PUT /api/products/:id`

Replaces the product fields. Send `name`, `price`, and `stock`; `description` may be supplied as a string or `null`. If omitted, the schema defaults it to `null`.

Returns `200 OK` with the updated product in `data`, or `404 PRODUCT_NOT_FOUND` if the ID does not exist.

### Partially update a product

`PATCH /api/products/:id`

Send one or more fields to update. Omitted fields remain unchanged. An empty request body is rejected. `description` can be set to `null` to clear it.

Example request to change only stock:

```json
{
  "stock": 15
}
```

Returns `200 OK` with the updated product in `data`, or `404 PRODUCT_NOT_FOUND` if the ID does not exist.

### Delete a product

`DELETE /api/products/:id`

Returns `204 No Content` when the product is deleted, or `404 PRODUCT_NOT_FOUND` if the ID does not exist. A successful response has no JSON body.

## Error responses

Application errors use this shape:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Product information is not correct",
    "details": [
      {
        "field": "name",
        "message": "Product name should be at least two chars long"
      }
    ]
  }
}
```

Common error codes include:

- `INVALID_PRODUCT_ID` — the ID is not a positive integer.
- `VALIDATION_ERROR` — request fields failed validation; `details` contains field-level issues.
- `PRODUCT_NOT_FOUND` — no product exists with the given ID.
- `INVALID_JSON` — the request body is malformed JSON.
- `INTERNAL_ERROR` — an unexpected server error occurred.

## Project structure

```text
src/
  config/       Environment and database configuration
  controllers/  HTTP request handlers
  database/     SQL schema and database initialization
  errors/       Application error type
  middlewares/  Shared Express middleware, including error handling
  models/       Product data types
  routes/       API route definitions
  schemas/      Zod validation schemas
  services/     PostgreSQL queries and product operations
  app.ts        Express application setup
  server.ts     Database initialization and server startup
```

## Available scripts

| Script | Purpose |
| --- | --- |
| `npm run build` | Compile TypeScript into `dist` |
| `npm start` | Start the compiled server |
| `npm run build:dev` | Watch and compile TypeScript changes |
| `npm run dev:server` | Watch and restart the compiled server |
