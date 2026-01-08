Next.js E-Commerce Application

A modern, fully responsive E-Commerce web application built using Next.js (App Router) and Tailwind CSS, with product data from Fake Store API and cart management using Redux Toolkit.

This project was developed as a technical assessment task and follows best practices for clean code, responsiveness, and performance.

---

Features

Home Page
- Hero section with CTA
- Categories section
- Featured products
- Most popular products
- Promotional banner
- Popular brands
- Customer reviews
- FAQ section

Product Listing
- Products fetched from Fake Store API
- Add to Cart functionality
- Button state changes:
  - `Add To Cart` → `✓ Added / Go to Cart`
- Prevents duplicate cart entries

Cart Page
- View cart items
- Increase / Decrease quantity
- Remove items from cart
- Automatic subtotal & total calculation
- Coupon code support
- Fully responsive layout

Coupon Code
- KP10 → 10% discount applied on subtotal

Responsive Design
- Mobile, Tablet & Desktop supported
- Clean layout with no UI breaking
- Tailwind CSS used exclusively (no Bootstrap, no UI libraries)


Tech Stack

- Next.js 14 (App Router)
- React
- Tailwind CSS
- Redux Toolkit
- Fake Store API
- Next/Image for optimized images

APIs Used

Products API
https://fakestoreapi.com/products

Cart API (Reference)
https://fakestoreapi.com/carts

Folder Structure

app/
│
├── page.jsx # Home page
├── cart/
│ └── page.jsx # Cart page
│
├── componetns/
│ ├── Navbar.jsx
│ ├── Hero.jsx
│ ├── Categories.jsx
│ ├── FeatureProducts.jsx
│ ├── MostPopularProduct.jsx
│ ├── PromoBanner.jsx
│ ├── PopularBrands.jsx
│ ├── CustomerReviews.jsx
│ ├── FAQ.jsx
│ └── Footer.jsx
│
├── store/
│ ├── store.js
│ └── cartSlice.js
│
├── globals.css
├── layout.jsx
└── README.md

Installation & Setup

Clone the Repository

git clone https://github.com/KishanPandya405/e-commerce-store.git
cd e-commerce-store

Install Dependencies
npm install

Run Development Server
npm run dev

Open your browser and visit:

http://localhost:3000


External Image Configuration

Add the following configuration in next.config.js:

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fakestoreapi.com",
      },
    ],
  },
};

module.exports = nextConfig;


Cart & Redux Logic

Cart state managed using Redux Toolkit

Supports:

Add to cart

Remove from cart

Quantity increment / decrement

Price updates automatically

Coupon logic handled at page level