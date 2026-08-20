# BIS Zaiqa-e-Serve — Admin Panel

Frontend admin console for the BIS Zaiqa-e-Serve smart cafeteria management system. Built with React, Ant Design, TailwindCSS, and Recharts. Uses dummy data for now (no backend required).

## Tech stack

- React 18 + Vite
- Ant Design 5 (components + theming)
- TailwindCSS 3 (utility layout + custom brand palette)
- React Router 6 (routing + protected routes)
- Recharts (dashboard & analytics charts)

## Getting started

```bash
cd admin
npm install
npm run dev
```

The app opens at `http://localhost:5173`.

## Login

Auth is mocked. Any email/password works — just click **Sign in**. The default email is pre-filled. Auth state persists in `localStorage` when "Remember me" is checked.

## Features

- Auth screens: Login, Register (request access), Forgot password
- Dashboard: KPI cards, sales area chart, category pie, hourly orders bar, top items, activity feed
- Orders: filterable/searchable table with status tags and summary stats
- Menu: card grid with add/edit/delete modal, nutrition info, veg/non-veg indicator
- Inventory: stock-level progress bars, low-stock alerts, restock actions
- Students: profile drawer, wallet balances, order history
- Analytics: sales vs orders trends, revenue by category, best sellers
- Billing: invoices table with tax, payment status, export actions
- Settings: profile, cafeteria config, and notification preferences

## Project structure

```
admin/
├── src/
│   ├── components/     # Reusable UI (PageHeader, StatCard)
│   ├── context/        # AuthContext
│   ├── data/           # dummyData.js (all mock data)
│   ├── layout/         # AdminLayout, Sidebar, Header
│   ├── pages/          # Route pages + auth/
│   ├── theme.js        # Ant Design theme tokens
│   ├── App.jsx         # Router
│   └── main.jsx        # Entry
└── ...config files
```
