# ShopEasy — E-commerce Application

A full-stack learning project exploring storefront design, REST APIs, user authentication, cart operations and order management with Node.js and MySQL.

## Project highlights

- Responsive storefront, product and checkout pages
- User registration and sign-in using bcrypt and JSON Web Tokens
- Client-side cart interactions and backend cart endpoints
- Product listing and order management APIs
- Express routes, controllers and MySQL database access

> Development demo. Some storefront/cart interactions still use local storage; not every workflow is fully integrated with the server.

## Architecture

```mermaid
flowchart LR
    A[HTML/CSS/JavaScript storefront] --> B[Express REST API]
    B --> C[Routes & Controllers]
    C --> D[(MySQL)]
    B --> E[Bcrypt & JWT]
```

| Layer | Technology |
| --- | --- |
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express |
| Database | MySQL, mysql2 |
| Authentication primitives | bcryptjs, jsonwebtoken |

## Local setup

1. Install Node.js and MySQL.
2. Import [backend/database/schema.sql](backend/database/schema.sql) in your local MySQL server.
3. Open the backend folder and configure the environment:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
```

Edit `.env` with your local database connection and a unique, long random JWT secret. Do not commit this file.

```powershell
npm start
```

In a separate terminal from the repository root:

```powershell
cd frontend
python -m http.server 5500
```

Open `http://localhost:5500`. The API is served on `http://localhost:5000` by default.

## API reference

| Method | Route | Purpose |
| --- | --- | --- |
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Sign in and receive a token |
| GET | /api/products | List products |
| POST | /api/cart/add | Add an item |
| GET | /api/cart/:user_id | Fetch cart items |
| PUT | /api/cart/update/:id | Update quantity |
| DELETE | /api/cart/remove/:id | Remove item |
| POST | /api/orders/place | Create an order |
| GET | /api/orders/user/:user_id | List user orders |
| GET | /api/orders/:id | Fetch an order |
| DELETE | /api/orders/delete/:id | Delete an order |

## Repository structure

- `frontend/` — storefront and browser interaction code
- `backend/controllers/` — request handlers
- `backend/routes/` — API route definitions
- `backend/models/` — database access helpers
- `backend/config/` — connection setup
- `backend/database/` — development schema

## Limitations and roadmap

This is not a production store. Authorization middleware exists but must be applied and tested across protected routes; cart and order endpoints currently accept user IDs from requests. Server-side price calculation, robust input validation, order line items, automated tests, and payment integration are future work. Use only sample data.

## Author

Prem Sagar Thakur · [GitHub](https://github.com/Premsagar987)
