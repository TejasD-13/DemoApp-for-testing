# Product Management API

A lightweight full-stack product listing application built with React, Vite, Node.js, and Express. It serves product data from an in-memory API and includes two OpenAPI 3.0.3 specifications representing the initial and proposed versions of the API contract.

## Technology Stack

- **Backend:** Node.js, Express, CORS
- **Frontend:** React, Vite, CSS
- **API Documentation:** OpenAPI 3.0.3 (JSON)

## Project Structure

```text
.
├── backend/
│   ├── routes/
│   │   └── productRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProductList.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── openapi-v1.json
├── openapi-v2.json
├── README.md
└── .gitignore
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18.11 or higher recommended for native `--watch` support)
- npm (included with Node.js)

## Installation

Install dependencies for both the backend and frontend:

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Running the Backend

Start the Express API server on port `5000`:

```bash
cd backend
npm run dev
```

The backend runs at `http://localhost:5000`.

## Running the Frontend

In a separate terminal, start the Vite development server:

```bash
cd frontend
npm run dev
```

The frontend fetches products from `http://localhost:5000/api/products` and displays them in a table.

To create a production build of the frontend:

```bash
cd frontend
npm run build
```

## API Endpoints

### Get All Products

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/products`
- **Status Code:** `200 OK`

#### Sample Response

```json
[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 55000
  },
  {
    "id": 2,
    "name": "Mechanical Keyboard",
    "category": "Accessories",
    "price": 3500
  },
  {
    "id": 3,
    "name": "Office Chair",
    "category": "Furniture",
    "price": 8500
  },
  {
    "id": 4,
    "name": "Wireless Mouse",
    "category": "Accessories",
    "price": 1200
  }
]
```

### Health Check

- **Method:** `GET`
- **URL:** `http://localhost:5000/api/health`
- **Status Code:** `200 OK`
- **Response:** `{ "status": "ok" }`

## OpenAPI Specifications

Two OpenAPI 3.0.3 JSON files are included at the project root:

- **`openapi-v1.json`** — Represents the initial API contract (`1.0.0`) matching the current backend implementation, with required response properties `id`, `name`, `category`, and `price`.
- **`openapi-v2.json`** — Represents the proposed API contract (`2.0.0`) with the following intentional breaking changes compared to Version 1:
  - Renames the `name` property to `productName`.
  - Removes the `category` property (including from the `required` array).
