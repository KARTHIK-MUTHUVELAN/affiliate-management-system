# Affiliate Management System

A full-stack affiliate platform built with React, Express, and MongoDB.

## Features

- Affiliate self-registration with KYC upload
- Admin approval and rejection workflow
- Role-based authentication using JWT
- Affiliate dashboard with clicks, conversions, earnings, and payout stats
- Referral link creation with sub-id and expiry support
- Click tracking and conversion tracking
- Automatic commission calculation
- Payout processing with TDS
- Creatives library and coupon generator
- Reports for admin and affiliates
- Fraud alert detection for repeated clicks from the same IP

## Tech Stack

### Frontend
- React
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT
- bcryptjs
- Multer

## Folder Structure

```bash
affiliate-management-system/
├── client
├── server
├── docs
├── postman_collection.json
└── README.md
```

## Setup

### 1) Backend

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

### 2) Frontend

```bash
cd client
npm install
npm run dev
```

## Environment Variables

Create a `.env` file in the `server` folder based on `.env.example`.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/affiliate_management
JWT_SECRET=supersecretjwt
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

## Demo Credentials

After seeding:

- Admin
  - Email: `admin@example.com`
  - Password: `Admin@123`

## Seed Data

```bash
cd server
npm run seed
```

This creates:
- 1 admin
- 3 affiliates
- 5 products
- 4 creatives
- commission rules
- sample conversions and payouts

## API Modules

- Auth
- Affiliates
- Admin
- Links
- Tracking
- Commissions
- Payouts
- Reports
- Creatives
- Coupons

## ER Diagram

Open `docs/ER-DIAGRAM.md`.

## Postman Collection

Import `postman_collection.json`.

## Deployment Notes

You can deploy:
- Frontend on Vercel / Netlify
- Backend on Render / Railway
- MongoDB Atlas for cloud DB

## Demo Flow

1. Register as affiliate
2. Upload KYC
3. Login as admin and approve affiliate
4. Login as affiliate
5. Create referral link
6. Simulate click tracking
7. Create conversion
8. View commission and payouts
9. View reports and fraud alerts

## Future Enhancements

- Pixel integrations
- Real multi-touch attribution
- Cross-device tracking
- Webhooks
- PayPal / Razorpay payout integration
- Email notifications
