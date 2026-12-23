# E-commerce API

A learning project for building an e-commerce REST API with Node.js, Express, TypeScript, PostgreSQL, and Zod.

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

The current scripts compile TypeScript to `dist` and watch the generated JavaScript.

To build and run open two terminals:

```bash
npm run build:dev
```

```bash
npm run dev:server
```

## API

Base URL: `http://localhost:3000`

JSON request bodies must use the `Content-Type: application/json` header. Product IDs must be positive decimal integers.

### Register a user

`POST /api/auth/register`

Send a name, valid email, and password (6–32 characters):

```json
{
  "name": "Alex Smith",
  "email": "alex@example.com",
  "password": "secret123"
}
```

Returns `201 Created` with the user and a JWT token. A duplicate email returns `409 EMAIL_ALREADY_EXISTS`.

### Log in

`POST /api/auth/login`

Send the email and password used when registering:

```json
{
  "email": "alex@example.com",
  "password": "secret123"
}
```

Returns `200 OK` with the user and a JWT token:

```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "Alex Smith",
    "email": "alex@example.com"
  },
  "token": "<jwt-token>"
}
```

Invalid email or password returns `401 UNAUTHORIZED_USER`.

### Get the current user

`GET /api/auth/me`

This endpoint requires a valid JWT. Send it in the `Authorization` header using the Bearer scheme:

```http
Authorization: Bearer <jwt-token>
```

Returns `200 OK` with the authenticated user's public information:

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Alex Smith",
    "email": "alex@example.com",
    "created_at": "2026-12-22T10:00:00.000Z"
  }
}
```

A missing, invalid, or expired token returns `401`. If the token is valid but its user no longer exists, the endpoint returns `404 USER_NOT_FOUND`.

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

### Get the current user's cart

`GET /api/cart`

Requires a valid JWT in the `Authorization: Bearer <jwt-token>` header. Returns `200 OK` with the authenticated user's cart items. An empty cart is returned as an empty array.

```json
{
  "success": true,
  "cart": [
    {
      "productId": 1,
      "productName": "Apple",
      "price": "2.50",
      "quantity": 2
    }
  ]
}
```

### Add an item to the current user's cart

`POST /api/cart/items`

Requires a valid JWT. Send a positive integer `productId` and `quantity`:

```json
{
  "productId": 1,
  "quantity": 2
}
```

Returns `201 Created` with the new cart item. Adding a product already present in the cart returns `409 ITEM_ALREADY_IN_THE_CART`; an unknown product returns `404 PRODUCT_NOT_FOUND`. Adding an item does not reserve or validate stock; stock should be checked when placing an order.

### Change a cart item's quantity

`PATCH /api/cart/items/:id`

Requires a valid JWT. The `id` path parameter is the cart item's ID, and the request body contains a positive integer `quantity`:

```json
{
  "quantity": 3
}
```

Returns `200 OK` with the updated cart item. If the item does not exist in the authenticated user's cart, returns `404 CART_ITEM_NOT_FOUND` (including when the ID belongs to another user's cart).

### Remove an item from the current user's cart

`DELETE /api/cart/items/:id`

Requires a valid JWT. The `id` path parameter is the cart item's ID. Returns `204 No Content` when the item is removed. If the item is not in the authenticated user's cart, returns `404 CART_ITEM_NOT_FOUND` (including when the ID belongs to another user's cart).

### Clear the current user's cart

`DELETE /api/cart`

Requires a valid JWT. Removes all items from the authenticated user's cart and returns `204 No Content`. The response is also `204` if the cart was already empty.

### Create an order from the current user's cart

`POST /api/orders`

Requires a valid JWT. Creates an order using all items in the authenticated user's cart, records each item's name and price at the time of purchase, decreases product stock, and clears the cart. These changes are committed together in a database transaction.

No request body is required. Returns `201 Created` with the created order:

```json
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "id": 12,
    "user_id": 1,
    "total_price": "59.98",
    "status": "pending",
    "created_at": "2026-12-23T10:00:00.000Z"
  }
}
```

An empty cart returns `400 EMPTY_CART`. If the cart contains more of a product than is available, the request returns `400 INSUFFICIENT_STOCK` and the order is not created.

### List the current user's orders

`GET /api/orders`

Requires a valid JWT. Returns `200 OK` with the authenticated user's orders and their items. The response is a flat array: each row represents one order item, so order fields repeat when an order contains multiple items. Results are ordered newest order first, then by item ID.

```json
{
  "success": true,
  "orders": [
    {
      "order_id": 12,
      "total_price": "59.98",
      "status": "pending",
      "created_at": "2026-12-23T10:00:00.000Z",
      "item_id": 31,
      "product_name": "Book",
      "unit_price": "19.99",
      "quantity": 2
    },
    {
      "order_id": 12,
      "total_price": "59.98",
      "status": "pending",
      "created_at": "2026-12-23T10:00:00.000Z",
      "item_id": 32,
      "product_name": "Pen",
      "unit_price": "10.00",
      "quantity": 2
    }
  ]
}
```

### Get one of the current user's orders

`GET /api/orders/:id`

Requires a valid JWT. The `id` path parameter must be a positive integer. Returns `200 OK` with the order's item rows in the same flat format used by `GET /api/orders`, wrapped in the `orders` array. An invalid ID returns `400 INVALID_ORDER_ID`; an order that does not exist or does not belong to the authenticated user returns `404 ORDER_NOT_FOUND`.

### Update an order's status

`PATCH /api/orders/:id/status`

Requires a valid JWT for an admin user. The `id` path parameter must be a positive integer. Send the new status in the request body:

```json
{
  "status": "processing"
}
```

Allowed statuses are `pending`, `processing`, `shipped`, `delivered`, and `cancelled`. Returns `200 OK` with the updated order:

```json
{
  "success": true,
  "order": {
    "id": 12,
    "user_id": 1,
    "total_price": "59.98",
    "status": "processing"
  }
}
```

An invalid order ID or status returns `400 VALIDATION_ERROR`. A nonexistent order returns `404 ORDER_NOT_FOUND`. A missing or invalid JWT returns `401`; a valid token without the admin role returns `403 FORBIDDEN`.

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
- `EMAIL_ALREADY_EXISTS` — an account with this email already exists.
- `ITEM_ALREADY_IN_THE_CART` — the product is already in the user's cart.
- `CART_ITEM_NOT_FOUND` — the cart item is not in the authenticated user's cart.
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
