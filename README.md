# LuxeSalon - Full-Stack Salon Booking Platform

![MERN Stack](https://img.shields.io/badge/MERN-Stack-blue?style=for-the-badge&logo=mongodb)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-purple?style=for-the-badge&logo=vite)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?style=for-the-badge&logo=mongodb)

LuxeSalon is a modern, high-converting salon booking web application built using the MERN stack (MongoDB, Express, React, Node.js). It provides a seamless platform for customers to explore salon services, view products, and book appointments, while offering an intuitive admin dashboard for salon owners to manage operations.

## 🌟 Features

### 👤 User Features
* **Authentication & Authorization:** Secure user registration and login using JWT (JSON Web Tokens) and bcrypt.
* **Service Browsing:** Browse a catalog of salon services with detailed descriptions and pricing.
* **Product Catalog:** View available salon products.
* **Booking System:** Interactive booking form to schedule appointments, with logic to prevent double booking.
* **Responsive UI:** Fully responsive design built with React-Bootstrap and standard Bootstrap for optimal mobile and desktop experiences.
* **Modern UI Elements:** Leveraging Lucide-React for crisp icons and Recharts for data visualization.

### 🛡️ Admin Features
* **Admin Dashboard:** Centralized dashboard for managing salon operations.
* **Booking Management:** View, approve, or manage customer appointments.
* **Service & Product Management:** Add, update, or remove services and products offered.
* **User Management:** Secure access to view user data.

## 🛠️ Technology Stack

**Frontend (Client)**
* [React 19](https://react.dev/) - UI Library
* [Vite](https://vitejs.dev/) - Build Tool
* [React Router DOM](https://reactrouter.com/) - Navigation
* [React-Bootstrap](https://react-bootstrap.github.io/) & [Bootstrap](https://getbootstrap.com/) - Styling and UI Components
* [Lucide React](https://lucide.dev/) - Iconography
* [Recharts](https://recharts.org/) - Charts and Data Visualization
* [Axios](https://axios-http.com/) - HTTP Client
* [date-fns](https://date-fns.org/) - Date Utility Library

**Backend (Server)**
* [Node.js](https://nodejs.org/) - JavaScript Runtime
* [Express.js](https://expressjs.com/) - Web Framework
* [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/) - NoSQL Database & ODM
* [JSON Web Token (JWT)](https://jwt.io/) - Authentication
* [Bcrypt.js](https://www.npmjs.com/package/bcryptjs) - Password Hashing
* [Nodemailer](https://nodemailer.com/) - Email Notifications

## 📂 Project Structure

This project is a monorepo containing both the frontend and backend applications.

```text
LuxeSalon/
├── backend/                  # Express/Node.js Server
│   ├── controllers/          # Request handlers
│   ├── middlewares/          # Custom middlewares (e.g., auth)
│   ├── models/               # Mongoose schemas (User, Booking, Service, Product)
│   ├── routes/               # API route definitions
│   ├── utils/                # Utility functions
│   ├── server.js             # Entry point for backend
│   └── package.json          # Backend dependencies
└── frontend/                 # React/Vite Client
    ├── public/               # Static assets
    ├── src/                  # React components, pages, and services
    ├── index.html            # Entry HTML file
    ├── vite.config.js        # Vite configuration
    └── package.json          # Frontend dependencies
```

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites

Ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v16 or higher)
* [MongoDB](https://www.mongodb.com/try/download/community) (Local installation or MongoDB Atlas URI)
* [Git](https://git-scm.com/)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/LuxeSalon.git
cd LuxeSalon
```

### 2. Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env` file in the `backend` directory and add the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the development server:
   ```bash
   npm run dev
   # or
   npm start
   ```

### 3. Frontend Setup

1. Open a new terminal window/tab and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend` directory (if needed for API URLs, though usually handled via Vite config proxy or constants):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 4. Application Access

Once both servers are running, open your browser and navigate to:
* **Frontend Application:** `http://localhost:5173`
* **Backend API:** `http://localhost:5000`

## 🛡️ Security Measures

* Passwords are hashed using `bcryptjs` before being stored in the database.
* Protected API routes require a valid `JWT` token passed via the Authorization header.
* CORS configured to secure cross-origin requests.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.
