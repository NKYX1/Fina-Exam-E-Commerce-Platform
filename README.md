# E‑Shop (React + Vite)

A polished, React‑based e‑commerce UI built with Vite. This repo implements the missing user stories requested:

- **US‑10**: Product grid pagination with **Load More** (smooth, no layout shift, simulated 1s delay)
- **US‑17**: **Payment Method** selection (fake) in Checkout
- **US‑18**: **Order Confirmation** screen after successful checkout
- **US‑19**: **View/Edit Profile** page with local persistence
- **US‑20**: **Order History** page
- **US‑22**: **Helpful error/empty states** (empty cart, no search results, no orders)

---

## 🚀 Quick Start

```bash
# 1) Install
npm install

# 2) Develop
npm run dev
# → open http://localhost:5173

# 3) Build
npm run build

# 4) Preview production build
npm run preview
```

**Requirements:** Node.js 18+

---

## 🌐 Available Routes

- `/` — Home
- `/shop` — Product listing with search + **Load More** (US‑10)
- `/checkout` — Shipping form + **Payment method** radios (US‑17)
- `/order-confirmation/:orderId` — Order success screen (US‑18)
- `/profile` — View/Edit profile (US‑19)
- `/orders` — Order history (US‑20)

---

## 🎨 Design Features

- Modern, glassy aesthetic with a dark gradient background
- Responsive 12‑column CSS grid
- Accessible controls (aria attributes on dynamic regions and counts)
- Skeleton placeholders during “Load More” delay to avoid perceived layout jumps
- Stable button bar with fixed min‑height to prevent UI shift (US‑10)
- Reusable **EmptyState** component for graceful fallbacks (US‑22)

---

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## 🚀 Deployment

Any static host that serves the `dist/` folder will work:

- **GitHub Pages**: build and deploy `dist` (configure SPA fallback if using hash‑less URLs)
- **Vercel / Netlify**: `npm run build` → auto‑detects Vite; set output to `dist/`
- **Static server**: `npx serve dist`

**SPA routing note:** For hosts without automatic SPA fallback, redirect unknown routes to `index.html`.

---

## ✅ Completed Tasks

- **US‑10** — _Load More / Pagination_: shows 6 products initially, 1‑second loading simulation, smooth expansion with no layout shift; button hides/ends gracefully.
- **US‑17** — _Payment Method Selection_: radio group for **Card**, **PayPal**, **Cash on Delivery**; single select; stores selected state; **Card** default.
- **US‑18** — _Order Confirmation Screen_: navigates to `/order-confirmation/:orderId` with generated ID.
- **US‑19** — _View/Edit Profile_: update profile details; persisted to `localStorage`; success “Saved” pill.
- **US‑20** — _View Order History_: table of past orders with date, count, total, and payment type.
- **US‑22** — _Error Handling_: Empty states for empty cart, empty order history, and empty search results; inline validation on checkout.

---

## 🧱 Architecture

- **Vite + React 18** with `react-router-dom` for routes
- Global store via **Context** (`StoreContext`) with `localStorage` persistence for cart, orders, and profile
- Mock data in `src/data/products.js` (24 items with images from picsum.photos)
- Reusable UI primitives: `EmptyState`, `ProductCard`

---

## 🧪 Manual Test Checklist

### US‑10
- Visit `/shop`; verify 6 products render initially.
- Click **Load More**: button shows `Loading…` ~1s; new products appear; no layout jump.
- Keep loading until end: message “You’ve reached the end.” replaces the button.
- Use search; when no results, see **No results** empty state; when query changes, visible count resets.

### US‑17 / US‑18
- Add items to cart; go to `/checkout`.
- Payment default is **Card**; switching radios updates the selected value.
- Submit without required fields to see validation; then submit successfully to see **Order Confirmation**.

### US‑19
- Go to `/profile`; edit fields; click **Save Changes**; “Saved” pill shows; refresh page and confirm persistence.

### US‑20 / US‑22
- After placing an order, `/orders` shows it in the list. With none, it shows the empty state.
- Empty cart on `/checkout` shows a helpful message + CTA.

---

## 📂 Project Structure

```text
ecom-vite-app/
├─ src/
│  ├─ components/
│  │  ├─ EmptyState.jsx
│  │  └─ ProductCard.jsx
│  ├─ context/
│  │  └─ StoreContext.jsx
│  ├─ data/
│  │  └─ products.js
│  ├─ pages/
│  │  ├─ Checkout.jsx
│  │  ├─ Home.jsx
│  │  ├─ OrderConfirmation.jsx
│  │  ├─ Orders.jsx
│  │  ├─ Profile.jsx
│  │  └─ Shop.jsx
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ styles.css
├─ index.html
├─ package.json
├─ vite.config.js
├─ .gitignore
└─ README.md
```

---

## 📝 Notes

- This is a front‑end only demo; no real payments are processed.
- Data persistence uses `localStorage` for demo purposes only.
- Product images are fetched from `picsum.photos`; replace with your CDN as needed.

