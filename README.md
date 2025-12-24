# Inventory & Rental Management System

A RESTful API built with Node.js, Express, and MongoDB for managing inventory, rentals, and staff authentication.

This project is designed as a backend service and follows clean architecture principles with proper validation, authentication, and testing.

---

## Features

- Staff authentication using JWT
- Role-based authorization (admin access)
- Inventory management (items & categories)
- Client and rental management
- Return processing with automatic rental fee calculation
- Centralized error handling
- Integration & unit testing with Jest

---

## Tech Stack

- Node.js
- Express
- MongoDB & Mongoose
- JWT Authentication
- Joi validation
- Jest & Supertest
- Winston logging

---

## API Endpoints

### Auth
- `POST /api/auth` – Login staff

### Staff
- `POST /api/staff` – Register new staff
- `GET /api/staff/me` – Get current staff profile

### Categories
- `GET /api/categories`
- `POST /api/categories`
- `PUT /api/categories/:id`
- `DELETE /api/categories/:id`

### Items
- `GET /api/items`
- `POST /api/items`
- `PUT /api/items/:id`
- `DELETE /api/items/:id`

### Rentals
- `POST /api/rentals`

### Returns
- `POST /api/returns` – Process item return

---

## Authentication

This API uses **JWT (JSON Web Tokens)** for authentication.  
Protected routes require the token to be sent in the request header:

```text
x-auth-token: <jwt_token>
```

## Setup

```bash
npm install
npm run dev
```