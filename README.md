
# 🛒 Store API

A RESTful Store API built with **Node.js**, **Express**, and **MongoDB** that allows users to retrieve and manage store products. This project demonstrates backend API structure, middleware usage, database integration, and error handling best practices.

---

## 📌 Features

* Express server setup
* MongoDB database connection using Mongoose
* Product routes and controllers
* Custom error handling middleware
* Not-found route handling
* Environment variable configuration
* Async error handling using `express-async-errors`
* RESTful API structure

---

## 🏗️ Project Structure

```
STORE-API/
│
├── controllers/        # Business logic for routes
├── db/                 # Database connection setup
├── middleware/         # Custom middleware (error handler, not found)
├── models/             # Mongoose models
├── routes/             # API route definitions
│
├── app.js              # Application entry point
├── populate.js         # Script to populate database
├── products.json       # Sample product data
├── .env                # Environment variables
├── package.json
└── README.md
```

---

## ⚙️ Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* dotenv
* express-async-errors

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/store-api.git
cd store-api
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Setup Environment Variables

Create a `.env` file in the root directory and add:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

---

### 4️⃣ Run the application

```bash
npm start
```

Server will start on:

```
http://localhost:5000
```

---

## 📡 API Endpoints

### Home Route

```
GET /
```

Returns the home page with a link to products.

---

### Products Route

```
GET /api/store/products
```

Returns a list of products from the database.

---

## 🧩 Middleware

### Not Found Middleware

Handles routes that do not exist.

### Error Handler Middleware

Catches and formats application errors.

---

## 🗄️ Database

MongoDB is used as the database. Connection is established in:

```
/db/connect.js
```

---

## 🧪 Populate Database

To populate the database with sample products:

```bash
node populate.js
```

---

## 📈 Future Improvements

* Product filtering and sorting
* Pagination
* Authentication & authorization
* Admin product management
* Rate limiting
* API documentation (Swagger)

---

## 👨‍💻 Author

**Salami Tunde Onileola**
Crop Protection Student — Federal University of Agriculture, Abeokuta
Software Engineer (Node.js)

---

# STORE-API
