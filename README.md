# 🖨️ Print OS — Printing Studio Management Software

A complete, fully-animated printing shop management system with a **multipage dashboard**, **sidebar + taskbar**, and a **password-protected Admin Panel**.

## ✨ Features

### 🏠 Main App (Multipage)
- **Dashboard** — animated stat counters, revenue line chart, order-status donut chart, live print queue, printer status, low-stock alerts
- **New Order** — product picker (12 print services), live bill calculator (GST 18%), drag-&-drop design file upload, confetti on order placed
- **Orders** — search, status filters, inline status change, delete, invoice view
- **Print Queue** — live job queue with animated printer + paper-out animation, start jobs, printing simulation engine
- **Customers** — customer cards, search, add/delete
- **Inventory** — stock levels, low-stock warnings, +/- adjust, restock
- **Billing** — GST invoices with print-ready layout (Print button)
- **Reports** — weekly bar chart, revenue trend, top products, CSV export
- **Settings** — shop profile, theme, preferences, data reset

### 🛡️ Admin Panel (`#/admin`)
- **Password:** `codvex.dev`
- Admin Dashboard with quick controls
- All Orders (admin view + export)
- Pricing / Rate Card — edit prices live, add new products
- Printer Management — online/offline toggle, CMYK ink refill, add printer
- Staff & Users — roles (Admin/Staff/Designer), activate/pause
- Inventory Control — bulk adjust (+10/−10), delete
- Activity Logs — full audit trail
- System Settings — shop identity, security toggles

### 🎨 UI & Animation
- CMYK-inspired premium dark theme (+ light mode toggle)
- Animated splash/boot loader, floating gradient blobs, grid overlay
- Every card, button, nav item & page is animated (stagger fade-up, hover lifts, shimmer, stripes)
- Collapsible sidebar, sticky taskbar with live clock, global search (`/` shortcut), notifications
- Toast notifications, modals, confetti celebrations
- Fully responsive (mobile sidebar drawer)
- Data persists in `localStorage` — no backend needed

## 🚀 Run Locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```
Or serve with any static server (VS Code Live Server, `npx serve`, etc.).

## 🔐 Admin Access
1. Click **Admin Panel** in the sidebar (or go to `#/admin`)
2. Enter password: **`codvex.dev`**
3. Full admin console unlocks — use **Lock Panel** to sign out

## 📁 Project Structure
```
index.html      — app shell (sidebar, taskbar, splash)
css/style.css   — complete animated design system
js/app.js       — SPA router, pages, charts, state management
```

Built with vanilla HTML/CSS/JS — zero dependencies, works offline.
