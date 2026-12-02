# Project Name Backend API

## Overview

This repository contains the Node.js, Express and MongoDB backend for **QuickBite**, a model food delivery service.

## Related Links

- **Backend API:** [Deployed Backend URL](https://project-3-backend-jcf0.onrender.com)
- **Frontend Application:** [Deployed Frontend URL](https://project-3-frontend-ur1x.netlify.app/)
- **Frontend Repository:** [Frontend Github Repository URL](https://github.com/fares-alkhayat/project-3-frontend)

## Technologies Used

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens or session authentication
- bcrypt
- dotenv
- Morgan
- Jest
- Supertest

## Front-end Features

Users:

- View restaurants and menu items available for purchase
- Leave star ratings and reviews for each restaurant
- Add products to cart and order without limits

Restaurants:

- View restaurants and menu items available for purchase
- Leave star ratings and reviews for each restaurant
- Add products to cart and order without limits
- Add and delete your own restaurants
- Add and delete your own food items

Admin:

- View restaurants and menu items available for purchase
- Leave star ratings and reviews for each restaurant
- Add products to cart and order without limits
- Add and delete your own restaurants
- Add and delete your own food items
- Add categories to sort out between restaurant types
- (using MongoDB) edit and delete reviews and ratings upon request

## Technical Features

- User registration
- User login and logout
- Authentication middleware
- CRUD API endpoints
- Request validation
- MongoDB relationships
- Rate Limiting
- Clear Error Handling with proper status codes
- Search and filtering
- Automated API tests
- Role-based or ownership-based authorization
- Any other features you want to highlight

## Project Structure

```text
server/
├── .github/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── tests/
├── app.js
└── server.js
```

### Folder Responsibilities

| Folder        | Purpose                                         |
| ------------- | ----------------------------------------------- |
| `config`      | Database and application configuration          |
| `controllers` | HTTP request and response handling              |
| `middleware`  | Authentication, validation and error middleware |
| `models`      | Mongoose schemas and models                     |
| `routes`      | Express route definitions                       |
| `tests`       | Automated tests                                 |
| `app.js`      | Express application configuration               |
| `server.js`   | Database connection and server startup          |

## Getting Started

### Prerequisites

Install:

- node.js
- MongoDB locally or a MongoDB Atlas account

## Installation

### 1. Clone the repository

```bash
git clone BACKEND_REPOSITORY_URL
cd BACKEND_REPOSITORY_NAME
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create `.env` in the root directory:

```env
PORT=3000
MONGODB_URI=your-connection-string
CLIENT_URL=http://localhost:5173
JWT_SECRET=unique-password-no-one-would-guess
```

### 4. Start the development server

```bash
npm run dev
```

The API should be available at:

```text
http://localhost:3000
```

## Database Models

### User

| Field       | Type   | Rules                                     |
| ----------- | ------ | ----------------------------------------- |
| `username`  | String | Required, unique, trimmed                 |
| `email`     | String | Required, unique, lowercase               |
| `password`  | String | Required, hashed                          |
| `role`      | String | `user`, `restaurant` or `admin`           |
| `createdAt` | Date   | Generated automatically                   |
| `updatedAt` | Date   | Generated automatically                   |

### Restaurant

| Field       | Type   | Rules                                     |
| ----------- | ------ | ----------------------------------------- |
| `name`  | String | Required, unique, trimmed, lowercase, length 4-25 chars.                 |
| `pictureUrl` | String | Required, trimmed |
| `owner`     | ObjectId | Required, unique               |
| `Location`  | String | Required, trimmed                          |
| `isApproved`      | Boolean | default: `false`
| `createdAt` | Date   | Generated automatically                   |
| `updatedAt` | Date   | Generated automatically                   |

### MenuItems

| Field       | Type   | Rules                                     |
| ----------- | ------ | ----------------------------------------- |
| `dishName`  | String | Required, unique, trimmed, lowercase, length 4-25 chars.                 |
| `pictureUrl` | String | Required, trimmed |
| `price` | Number | Required, range: 0.1-50 |
| `restaurant` | ObjectId | Required
| `createdAt` | Date   | Generated automatically                   |
| `updatedAt` | Date   | Generated automatically                   |

### Reviews

| Field       | Type   | Rules                                     |
| ----------- | ------ | ----------------------------------------- |
| `text`  | String | Required |
| `rating` | Number | Required, range: 0-5 |
| `owner`     | ObjectId | Required,                |
| `restaurant`  | ObjectId | Required,                           |
| `createdAt` | Date   | Generated automatically                   |
| `updatedAt` | Date   | Generated automatically                   |


### Category

| Field       | Type   | Rules                                     |
| ----------- | ------ | ----------------------------------------- |
| `category`  | String |  |
| `restaurant` | ObjectId | Referring to restaurant |
| `createdAt` | Date   | Generated automatically                   |
| `updatedAt` | Date   | Generated automatically                   |

### Cart

| Field       | Type   | Rules                                     |
| ----------- | ------ | ----------------------------------------- |
| `user`  | ObjectId | Required, referrring to user |
| `menuItem` | ObjectId | Required, referring to menu items |
| `total`     | Number |                |
| `createdAt` | Date   | Generated automatically                   |
| `updatedAt` | Date   | Generated automatically                   |

## Entity Relationships

Add your ERD image here:

![ERD for QuickBite](<Untitled Diagram.drawio.png>)

## API Base URL

Local development:

```text
http://localhost:3000
```

Production:

```text
https://your-deployed-api.com
```

## Endpoints

### Dishes (Menu Items)

| Method   | Endpoint                   | Access        | Description      |
| -------- | -------------------------- | ------------- | ---------------- |
| `POST`   | `/:restaurantID`            | Authenticated | Create a dish |
| `PUT`    | `/:restaurantID/:dishID`    | Owner/Admin   | Update a dish |
| `DELETE` | `/:restaurantID/:dishID`    | Owner/Admin   | Delete a dish |

### Restaurants and Reviews

| Method   | Endpoint                   | Access        | Description      |
| -------- | -------------------------- | ------------- | ---------------- |
| `GET`   | `/:restaurantID/review`            | Open access | Open all reviews in a restaurant |
| `GET`    | `/:restaurantID/review/:reviewID`    | Open access   | Open one review |
| `POST` | `/:restaurantID/review`    | Authenticated   | Create a review |
| `POST`   | `/`            | Owner | Create a restaurant |
| `PUT`    | `/:restaurantID/`    | Owner   | Update a restaurant |
| `GET` | `/`    | Open access   | Open all restaurants |
| `GET`    | `/:restaurantID/`    | Open access   | Open a restaurant |
| `DELETE` | `/:restaurantID/`    | Owner/Admin   | Delete a restaurant |

### Categories

| Method   | Endpoint                   | Access        | Description      |
| -------- | -------------------------- | ------------- | ---------------- |
| `GET`   | `/category`            | Open access | Open all categories |
| `GET`   | `/:categoryID`            | Open access | Open one category |
| `POST`    | `/`    | Admin   | Create a category |
| `PUT` | `/:categoryID`    | Admin   | Update a category |
| `DELETE`   | `/:categoryID`            | Admin | Delete a category |

### Carts

| Method   | Endpoint                   | Access        | Description      |
| -------- | -------------------------- | ------------- | ---------------- |
| `POST`    | `/`    | Authenticated   | Add an item into the cart |
| `PUT` | `/`    | Authenticated   | Update an item into the cart |
| `DELETE`   | `/:cartId`            | Authenticated | Delete an item into the cart |
| `DELETE`   | `/:cartId/all`            | Authenticated | Delete all items into the cart |

## Status Codes

Use these or any other status codes you implemented

| Status | Meaning in this API                |
| -----: | ---------------------------------- |
|  `200` | Successful request                 |
|  `201` | Resource created                   |
|  `204` | Successful deletion with no body   |
|  `400` | Invalid request                    |
|  `401` | Authentication required or invalid |
|  `403` | Authenticated but not permitted    |
|  `404` | Resource not found                 |
|  `409` | Resource conflict                  |
|  `429` | Too many requests                  |
|  `500` | Unexpected server error            |

## Testing

Run tests:

```bash
npm test
```

Tests should use a dedicated test database or an in-memory database.

## Future Enhancements

...

## Team Members

| Name         | GitHub           | Responsibilities       |
| ------------ | ---------------- | ---------------------- |
| Fares Alkhayat | fares-alkhayat | Models, routing, front-end/interface development, README, administrator of the GitHub repository and deployment|
| Husain Mandeel | husain-ahmed-123 | CSS styling, authentication...                  |
| Redha Mohammed | redha-moh3     | Models, front-end/interface development and leader of the project (not including GitHub/deployment administration)                   |


## Credits

© 2026 Fares Alkhayat, Husain Mandeel and Redha Mohammed. All rights reserved.