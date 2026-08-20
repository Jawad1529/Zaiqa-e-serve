# BIS Zaiqa-e-Serve — User Website

Student-facing website for the BIS Zaiqa-e-Serve smart cafeteria system. Fully responsive (mobile + desktop), built with React, Ant Design, TailwindCSS, and dummy data (no backend required).

## Tech stack

- React 18 + Vite
- Ant Design 5
- TailwindCSS 3 (responsive layout + brand palette)
- React Router 6

## Getting started

```bash
cd user
npm install
npm run dev
```

Opens at `http://localhost:5174`.

## Login

Auth is mocked — any email/password works. The login form is pre-filled; just click **Sign in**. Session persists in `localStorage`.

## Features

- Responsive layout: sticky top navbar on desktop, bottom tab bar on mobile
- Home: hero, category shortcuts, popular items, and personalized recommendations (when signed in)
- Menu: search, category filter, veg/non-veg toggle, sorting
- Item detail: nutrition breakdown (calories/protein/carbs/fat), quantity selector, similar items
- Cart: quantity edits, tax calculation, payment method, mock checkout
- Orders (logged-in): order history with status and one-tap reorder
- Profile (logged-in): stats, editable details, wallet balance, recommendations
- Auth: Login and Register with split-panel branded design

## Project structure

```
user/
├── src/
│   ├── components/   # FoodCard, SectionHeader
│   ├── context/      # AuthContext, CartContext
│   ├── data/         # menu.js (dummy menu, history, recommendations)
│   ├── layout/       # SiteLayout, Navbar, MobileNav, Footer
│   ├── pages/        # Home, Menu, ItemDetail, Cart, Orders, Profile + auth/
│   ├── theme.js
│   ├── App.jsx
│   └── main.jsx
└── ...config files
```
