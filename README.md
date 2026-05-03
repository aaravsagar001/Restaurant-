# 🍕 Restaurant Food Delivery App

A full-stack food delivery web application built with **React**, **Node.js**, **Express**, and **MongoDB**.

## Project Structure

```
Restaurant-food-delivery-app-main/
├── backend/          # Node.js + Express API server (port 4000)
├── frontend/frontend # React customer-facing app (port 5173)
└── admin/            # React admin dashboard (port 5174)
```

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, React Router, Axios |
| Admin     | React 19, Vite, React Router, Axios |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB Atlas (Mongoose)            |
| Auth      | JWT (jsonwebtoken) + bcryptjs       |
| Payments  | Stripe Checkout                     |
| Images    | Multer (local file storage)         |

---

## Prerequisites

Make sure you have these installed:

- **Node.js** v18 or higher → https://nodejs.org
- **npm** v9 or higher (comes with Node.js)
- A **MongoDB Atlas** account → https://www.mongodb.com/atlas
- A **Stripe** account (for payments) → https://stripe.com

---

## Setup Instructions

### Step 1 — Clone / Open the project

Open the `Restaurant-food-delivery-app-main` folder in your terminal.

---

### Step 2 — Configure Backend Environment Variables

Navigate to the `backend` folder and create a `.env` file (already created for you). Edit it with your real values:

```
backend/.env
```

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/food-del
JWT_SECRET=your_super_secret_jwt_key_here
STRIPE_SECRET_KEY=<your_stripe_secret_key>
FRONTEND_URL=http://localhost:5173
PORT=4000
```

**Where to get these values:**
- `MONGODB_URI` → MongoDB Atlas → Connect → Drivers → copy the connection string
- `JWT_SECRET` → Any long random string (e.g., `openssl rand -base64 32`)
- `STRIPE_SECRET_KEY` → Stripe Dashboard → Developers → API Keys → Secret key

---

### Step 3 — Install Backend Dependencies

```bash
cd backend
npm install
```

---

### Step 4 — Configure Frontend Environment Variables

The `frontend/frontend/.env` file is already created:

```env
VITE_API_URL=http://localhost:4000
```

No changes needed for local development.

---

### Step 5 — Install Frontend Dependencies

```bash
cd frontend/frontend
npm install
```

---

### Step 6 — Configure Admin Environment Variables

The `admin/.env` file is already created:

```env
VITE_API_URL=http://localhost:4000
```

No changes needed for local development.

---

### Step 7 — Install Admin Dependencies

```bash
cd admin
npm install
```

---

## Running the Project

You need **3 terminals** running simultaneously:

### Terminal 1 — Backend Server

```bash
cd backend
npm run server
```

Server starts at: **http://localhost:4000**

### Terminal 2 — Frontend (Customer App)

```bash
cd frontend/frontend
npm run dev
```

App opens at: **http://localhost:5173**

### Terminal 3 — Admin Panel

```bash
cd admin
npm run dev
```

Admin opens at: **http://localhost:5174**

---

## API Endpoints

### User
| Method | Endpoint              | Description        | Auth |
|--------|-----------------------|--------------------|------|
| POST   | /api/user/register    | Register new user  | No   |
| POST   | /api/user/login       | Login user         | No   |

### Food
| Method | Endpoint              | Description        | Auth |
|--------|-----------------------|--------------------|------|
| POST   | /api/food/add         | Add food item      | No   |
| GET    | /api/food/list        | Get all food items | No   |
| POST   | /api/food/remove      | Remove food item   | No   |

### Cart
| Method | Endpoint              | Description        | Auth |
|--------|-----------------------|--------------------|------|
| POST   | /api/cart/add         | Add item to cart   | Yes  |
| POST   | /api/cart/remove      | Remove from cart   | Yes  |
| POST   | /api/cart/get         | Get cart data      | Yes  |

### Orders
| Method | Endpoint              | Description        | Auth |
|--------|-----------------------|--------------------|------|
| POST   | /api/order/place      | Place new order    | Yes  |
| POST   | /api/order/verify     | Verify payment     | No   |
| POST   | /api/order/userorders | Get user orders    | Yes  |
| GET    | /api/order/list       | List all orders    | No   |
| POST   | /api/order/status     | Update order status| No   |

### Images
| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| GET    | /images/:filename     | Serve food images  |

---

## Features

### Customer App
- Browse food menu by category
- Add/remove items from cart
- User registration and login
- Place orders with delivery address
- Stripe payment integration
- View order history and status

### Admin Panel
- Add new food items with image upload
- View and delete food items
- View all orders
- Update order status (Food Processing → Out for delivery → Delivered)

---

## Stripe Payment Testing

Use these test card numbers in Stripe Checkout:

| Card Number         | Scenario        |
|---------------------|-----------------|
| 4242 4242 4242 4242 | Payment success |
| 4000 0000 0000 9995 | Payment decline |

Use any future expiry date and any 3-digit CVC.

---

## Common Issues & Fixes

**Backend won't start:**
- Make sure `.env` file exists in `backend/` with all required variables
- Check MongoDB URI is correct and your IP is whitelisted in Atlas

**Frontend shows no food items:**
- Make sure backend is running on port 4000
- Check browser console for CORS or network errors

**Payment not working:**
- Make sure `STRIPE_SECRET_KEY` is set in backend `.env`
- Use Stripe test keys (starting with `sk_test_`) for development

**Images not loading:**
- Make sure the `backend/uploads/` folder exists
- Backend must be running for `/images/` route to work

---

## Project Fixes Applied

The following issues were fixed during setup:

1. **Hardcoded MongoDB URI** → moved to `.env` variable
2. **Hardcoded backend URLs** → now use `VITE_API_URL` env variable
3. **Typo in `orderModel.js`** → `defalut` fixed to `default`
4. **`Date.now` in schema** → fixed from `Date.now()` to `Date.now` (function reference)
5. **Renamed `foodContoller.js`** → new clean `foodController.js` created
6. **CORS** → restricted to known frontend origins instead of wildcard
7. **Admin default route** → added `/` redirect to Add page
8. **Missing `react-toastify`** → added to frontend dependencies
9. **Admin port** → set to 5174 to avoid conflict with frontend on 5173
10. **Error handling** → improved error messages throughout backend
