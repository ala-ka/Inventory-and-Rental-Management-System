# Inventory & Rental Management System

A RESTful API built with Node.js, Express, and MongoDB for managing inventory, rentals, and staff authentication.

This project is backend-focused and demonstrates clean architecture principles, authentication, validation, centralized error handling, logging, and API testing.

## ✨ Features

- Staff authentication using JWT
- Role-based authorization (admin access)
- Inventory management (items & categories)
- Client and rental management
- Return processing with automatic rental fee calculation
- Centralized error handling
- Logging with Winston (file and console)
- Unit and integration testing with Jest

## 🛠 Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB & Mongoose** - Database and ODM
- **JWT** - Authentication
- **Joi** - Request validation (via middleware)
- **Winston** - Logging
- **Jest & Supertest** - Testing

## 📚 API Endpoints

### 🔐 Authentication

- `POST /api/auth` – Login staff

### 👥 Staff

- `POST /api/staff` – Register new staff (admin only)
- `GET /api/staff/me` – Get current staff profile

### 📁 Categories

- `GET /api/categories` – List all categories
- `POST /api/categories` – Create new category
- `PUT /api/categories/:id` – Update category
- `DELETE /api/categories/:id` – Delete category

### 📦 Items

- `GET /api/items` – List all items
- `POST /api/items` – Add new item
- `PUT /api/items/:id` – Update item
- `DELETE /api/items/:id` – Remove item

### 🏪 Rentals

- `POST /api/rentals` – Create a new rental

### 🔄 Returns

- `POST /api/returns` – Process item return and calculate rental fee

### 📖 API Documentation (Swagger)

All API endpoints are documented using Swagger (OpenAPI 3.0).  
You can access the interactive documentation and try endpoints directly at:

`http://localhost:3000/api-docs`

The documentation includes:
- Request & response schemas for all endpoints
- JWT authentication for protected routes
- Endpoint descriptions and examples

## 🔒 Authentication

This API uses JWT (JSON Web Tokens).

Protected routes require the token in the request header:

```
x-auth-token: <jwt_token>
```
Protected routes require a JWT token.  
Generate a token by logging in via `POST /api/auth` and then click the "Authorize" button in Swagger UI to enter the token for accessing protected routes.

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/ala-ka/Inventory-and-Rental-Management-System.git
cd Inventory-and-Rental-Management-System
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure application settings**

The project uses the `config/` folder to manage environment settings:

- `config/default.json` – default configuration (development)
- `config/test.json` – test environment
- `config/custom-environment-variables.json` – maps sensitive variables to system environment variables

You can edit `config/default.json` to set your MongoDB URI and JWT private key:

```json
{
  "jwtPrivateKey": "your_actual_jwt_private_key",
  "db": "mongodb://localhost/inventory_rental"
}
```

**Optional:** For sensitive deployments, you can set `INVENTORY_RENTAL_JWT_PRIVATE_KEY` as an environment variable, which will override the value in `default.json`.

4. **Start the development server**

```bash
npm run dev
```

5. **Run tests**

```bash
npm test
```

## 🧪 Testing

- Unit tests for middleware and models
- Integration tests for API endpoints (auth, categories, returns)
- Authentication and authorization tests
- Validation and error handling tests

Run all tests:

```bash
npm test
```

Run tests with coverage report:

```bash
npm test -- --coverage
```

## 📊 Logging

Logging is implemented using Winston:

- **Console** – For development environment
- **File** – `logfile.log` and `uncaughtExceptions.log`
- **Log levels:** error, warn, info, verbose, debug, silly

## 🏗 Project Structure

```
Inventory-and-Rental-Management-System/
├── .gitignore
├── index.js                     # Application entry point
├── package.json
├── package-lock.json
├── README.md
├── logfile.log                  # Application logs
├── uncaughtExceptions.log       # Uncaught exception logs
│
├── config/                      # Environment configuration
│   ├── custom-environment-variables.json
│   ├── default.json
│   └── test.json
│
├── middleware/                  # Custom middleware
│   ├── admin.js
│   ├── async.js
│   ├── auth.js
│   ├── error.js
│   ├── validate.js
│   └── validateObjectId.js
│
├── models/                      # Mongoose models
│   ├── category.js
│   ├── client.js
│   ├── item.js
│   ├── rental.js
│   └── staff.js
│
├── routes/                      # API routes
│   ├── auth.js
│   ├── categories.js
│   ├── clients.js
│   ├── items.js
│   ├── rentals.js
│   ├── returns.js
│   └── staff.js
│
├── startup/                     # Application startup logic
│   ├── config.js
│   ├── db.js
│   ├── logging.js
│   ├── prod.js
│   ├── routes.js
│   └── validation.js
│
└── tests/                       # Automated tests
    ├── integration/             # Integration tests
    │   ├── auth.test.js
    │   ├── categories.test.js
    │   └── returns.test.js
    │
    └── unit/                    # Unit tests
        ├── middleware/
        │   └── auth.test.js
        └── models/
            └── staff.test.js

```

## 🔧 Development

- **Development mode:** `npm run dev`
- **View API docs:** Open `http://localhost:3000/api-docs` in your browser to explore and test the API
- **Production start:** `npm start`

## 📝 Notes

- All POST, PUT, and DELETE endpoints require authentication
- Admin privileges are required for staff registration
- Rental fees are calculated automatically upon return
- Input validation is performed via middleware (Joi schemas)

## 🎯 Purpose

This project demonstrates professional backend development practices with Node.js, focusing on REST API design, security, testing, and maintainability. Suitable for learning, portfolio projects, or as a foundation for real-world applications.
