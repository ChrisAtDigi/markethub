# MarketHub - Multi-Vendor Marketplace Demo

A React-based marketplace MVP demo built for Rolodex IT Solutions portfolio.

## Features

- **Browse Products** - Grid view with category filters and search
- **Product Details** - Full product pages with image gallery
- **Shopping Cart** - Add/remove items, quantity management
- **Mock Checkout** - Complete checkout flow (no real payments)
- **Vendor Storefronts** - Individual vendor profile pages
- **Vendor Dashboard** - Demo seller dashboard with stats
- **Responsive Design** - Mobile-first, works on all devices

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Backend**: Firebase (Auth, Firestore)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Firebase Setup (Optional)

For authentication features, create a Firebase project and add your config:

1. Create a Firebase project at https://console.firebase.google.com
2. Enable Authentication (Email/Password and Google)
3. Create a Firestore database
4. Copy `.env.example` to `.env` and fill in your Firebase config

```bash
cp .env.example .env
```

## Project Structure

```
src/
├── components/
│   ├── layout/      # Header, Footer, Layout
│   ├── products/    # ProductCard, ProductGrid, CategoryFilter
│   ├── cart/        # CartSidebar
│   └── common/      # Button, Input, LoadingSpinner
├── pages/
│   ├── Home.jsx
│   ├── Browse.jsx
│   ├── ProductDetail.jsx
│   ├── VendorStorefront.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── Login.jsx
│   ├── Profile.jsx
│   └── VendorDashboard.jsx
├── context/
│   ├── AuthContext.jsx
│   └── CartContext.jsx
├── data/
│   └── seedData.js  # Demo products and vendors
├── lib/
│   └── firebase.js
├── App.jsx
└── main.jsx
```

## Demo Data

The app includes seed data with:
- 6 product categories
- 3 demo vendors
- 8 sample products

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Deployment

Build and deploy to Firebase Hosting:

```bash
npm run build
firebase deploy --only hosting
```

## Part of Rolodex Solutions

This demo is part of the Rolodex IT Solutions portfolio, showcasing marketplace platform capabilities.

**Demo URL**: `/solutions/marketplace` | `/demo/markethub`

---

Built with React + Vite + Tailwind CSS
