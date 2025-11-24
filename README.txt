# Cafe Management (Spring Boot + React)

This project is a conversion of your JSP/Servlet based Cafe_Management app into a modern stack:

- **Backend**: Spring Boot 3 (REST API, MySQL, JPA)
- **Frontend**: React + Vite + Axios + React Router

## How to run backend

```bash
cd backend
mvn spring-boot:run
```

Before running, update `src/main/resources/application.properties`:

```properties
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD
```

Also ensure MySQL has a database named `CafeManagement`. On first start, Spring Boot will create tables and insert demo data (see `schema.sql` and `data.sql`).

Demo accounts:

- Customer: `customer@cafe.com` / `password`
- Admin: `admin@cafe.com` / `admin123` (hard-coded)

## How to run frontend

```bash
cd frontend
npm install
npm run dev
```

The React app will start on `http://localhost:5173` and talks to the backend on `http://localhost:8080/api`.

## Main REST endpoints

- `POST /api/auth/login` – login as ADMIN or CUSTOMER
- `POST /api/customers` – register customer
- `GET /api/foods` – list foods
- `POST /api/foods` – add food (admin)
- `PUT /api/foods/{id}` – update food (admin)
- `DELETE /api/foods/{id}` – delete food (admin)
- `GET /api/cart?customerId=` – view cart
- `POST /api/cart` – add item
- `PUT /api/cart/{cartId}` – update quantity
- `DELETE /api/cart/{cartId}` – remove item
- `POST /api/orders` – place order from cart
- `GET /api/orders?customerId=` – list orders for customer
```
