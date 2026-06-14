# 🌾 Friendly Farmers

Friendly Farmers is a MERN Stack web application that connects farmers directly with consumers. The platform eliminates middlemen, allowing farmers to sell their agricultural products at fair prices while customers get access to fresh produce directly from the source.

---

## 🚀 Features

### 👨‍🌾 Farmer Module

* Farmer registration and login
* Add new products
* Update product information
* Manage inventory
* View product listings

### 🛒 Customer Module

* Customer registration and login
* Browse available products
* View product details
* Add products to cart
* Place orders

### 🔒 Authentication & Security

* User authentication
* Secure password storage
* Protected routes

### 📦 Product Management

* Create, Read, Update, Delete (CRUD) operations
* Product categorization
* Product image support

### 💳 Payment Integration

* Razorpay payment gateway integration
* Secure online transactions

---

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* Axios
* React Router

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Tools & Platforms

* Git & GitHub
* Postman
* VS Code

---

## 📂 Project Structure

```text
FriendlyFarmers/
│
├── admin/
│   ├── src/
│   └── public/
│
├── frontend/
│   ├── src/
│   └── public/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── server.js
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/ChethanS21/Friendly-Farmers.git
cd Friendly-Farmers
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:4000
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

### Admin Panel Setup

```bash
cd admin
npm install
npm run dev
```

---

## 🔄 API Features

### Authentication

* User Registration
* User Login

### Products

* Add Product
* View Products
* Update Product
* Delete Product

### Orders

* Create Order
* Manage Orders
* Order Tracking

### Payments

* Razorpay Integration

---

## 🎯 Project Objectives

* Empower farmers through direct selling
* Reduce dependency on intermediaries
* Increase farmer profitability
* Provide fresh products to consumers
* Build a transparent agricultural marketplace

---

## 📈 Future Enhancements

* Product reviews and ratings
* Real-time order tracking
* AI-based crop recommendations
* Mobile application
* Advanced analytics dashboard
* Multi-language support

---

## 👨‍💻 Author

**Chethan S**

GitHub: https://github.com/ChethanS21

---

## 📜 License

This project is developed for educational and learning purposes.
