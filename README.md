# Paradise Nursery

Paradise Nursery is an online houseplant shop built with **React** and **Redux Toolkit**.
Visitors can browse plants grouped by category, add them to a shopping cart,
and manage the cart (change quantities, remove items, see totals).

## Features

- Landing page with the company name, a short "About Us" section and a **Get Started** button
- Product listing with 3 categories and 6 plants each (thumbnail, name, description, price)
- **Add to Cart** button that adds the plant, disables itself afterwards and updates the cart icon count
- Navigation bar (Home, Plants, Cart) shown on both the product listing and cart pages
- Shopping cart page with:
  - thumbnail, name and unit price for each plant
  - increase / decrease quantity buttons
  - subtotal per plant and total cart amount
  - delete button for each item
  - **Checkout** button (shows a "Coming Soon" message)
  - **Continue Shopping** button back to the product listing

## Tech stack

- React 18
- Redux Toolkit + React Redux
- Vite

## Project structure

```
src/
  App.jsx          Landing page
  App.css          Landing page styles (background image)
  AboutUs.jsx      Company description
  CartSlice.jsx    Redux slice for the cart (addItem, removeItem, updateQuantity)
  store.js         Redux store
  ProductList.jsx  Product listing + navbar
  ProductList.css
  CartItem.jsx     Shopping cart page
  CartItem.css
  main.jsx
```

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

To create a production build:

```bash
npm run build
```
