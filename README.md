# E-Commerce Backend System

## Introduction
This project is a RESTful E-Commerce Backend developed using Node.js, Express.js, MongoDB, JWT Authentication, and Mongoose. The system provides APIs for user management, product management, shopping cart operations, and order processing.

## Technologies Used
* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* Postman

## Features
### User Module
* User Registration
* User Login
* Password Encryption
* JWT Authentication

### Product Module
* Create Product
* View Products
* Update Product
* Delete Product

### Cart Module
* Add Product to Cart
* View Cart
* Remove Cart Item

### Order Module
* Place Order
* View Orders
* Update Order Status

## API Endpoints
### User APIs

POST /api/users/register

POST /api/users/login

### Product APIs

GET /api/products

GET /api/products/:id

POST /api/products

PUT /api/products/:id

DELETE /api/products/:id

### Cart APIs

POST /api/cart

GET /api/cart

DELETE /api/cart/:id

### Order APIs

POST /api/orders

GET /api/orders

PUT /api/orders/:id

## Conclusion
The project demonstrates backend development concepts including REST APIs, authentication, database integration, middleware, and CRUD operations using the MERN technology stack.
