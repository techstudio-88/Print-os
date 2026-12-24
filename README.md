# 🖨️ TRUE VENDO · Print OS — Printing Studio Management Software

**Theme:** Red & White · **Logo:** TRUE VENDO (changeable from Admin Panel) · **Cloud:** Supabase

A complete, fully-animated printing shop management system with a **multipage dashboard**, **sidebar + taskbar**, and a **password-protected Admin Panel**. Data auto-syncs to **Supabase** (same project as the hotel app — separate `printos_*` tables, hotel data untouched).

## ✨ Features

### 🏠 Main App (Multipage)
- **Dashboard** — animated stat counters, revenue line chart, order-status donut chart, live print queue, printer status, low-stock alerts
- **New Order** — product picker (12 print services), live bill calculator (GST 18%), drag-&-drop design file upload, confetti on order placed
- **Orders** — search, status filters, inline status change, delete, invoice view
- **Print Queue** — live job queue with animated printer + paper-out animation, start jobs, printing simulation engine
- **Customers** — customer cards, search, add/delete
- **Inventory** — stock levels, low-stock warnings, +/- adjust, restock
- **Billing** — GST invoices with TRUE VENDO logo, print-ready layout
- **Reports** — weekly bar chart, revenue trend, top products, CSV export
- **Settings** — shop profile, tagline, theme, preferences, data reset

### 🛡️ Admin Panel (`#/admin` — password: `codvex.dev`)
- Admin Dashboard with quick controls
- **Subscription & Plans** — 2 plans (Starter/Pro) with editable pricing, **3-day trial activation**, custom duration, manual block; trial/expiry khatam hone pe app **auto-block** ho jata hai (block screen + admin login se reactivate)
- All Orders (admin view + export)
- Pricing / Rate Card — edit prices live, add new products
- Printer Management — online/offline toggle, CMYK ink refill, add printer
- Staff & Users — roles (Admin/Staff/Designer), activate/pause
- Inventory Control — bulk adjust (+10/−10), delete
- Activity Logs — full audit trail
- **System Settings:**
  - 🎨 **Branding** — upload your own **logo**, change **shop name**, **tagline**, and **theme color** (poora app usi color me badal jayega) + 8 preset colors
  - ☁️ **Supabase** — URL + anon key config, Test Connection, Push/Pull cloud sync, auto-sync toggle

### 🎨 UI & Animation
- **Red & White** premium theme (client requirement) + dark mode toggle
- TRUE VENDO logo in sidebar, splash screen, favicon & invoices
- Animated splash/boot loader, floating gradient blobs, grid overlay
- Every card, button, nav item & page is animated (stagger fade-up, hover lifts, shimmer, stripes)
- Collapsible sidebar, sticky taskbar with live clock, global search (`/` shortcut), notifications
- Toast notifications, modals, confetti celebrations
- Fully responsive (mobile sidebar drawer)

## ☁️ Supabase Setup (already connected!)
- Project: **Arena hotel** (`ypqzwkbiwnhefqqtqgog`) — same project, **alag `printos_*` tables**, hotel `arena_*` tables bilkul safe
- Tables: `printos_settings, printos_orders, printos_customers, printos_products, printos_printers, printos_inventory, printos_staff, printos_logs`
- App boot par cloud se latest data pull karta hai; har change auto-sync hota hai (Admin → System Settings → Supabase)
- Schema file: [`supabase/schema.sql`](supabase/schema.sql) — fresh project me run karne ke liye

## 🚀 Run Locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```
Or serve with any static server (VS Code Live Server, `npx serve`, etc.).

## 🔐 Admin Access (Owner Only — sidebar me hidden hai)
1. Direct URL pe jao: `#/admin` (app sidebar me Admin link nahi dikhta)
2. Enter password: **`codvex.dev`**
3. Full admin console unlocks — **Lock Panel** to sign out
4. Admin se jo bhi change karo (logo, pricing, plans, settings) — Supabase sync se **sabke panels** me reflect hota hai

## 📁 Project Structure
```
index.html          — app shell (sidebar, taskbar, splash)
css/style.css       — complete animated design system (Red & White)
js/app.js           — SPA router, pages, charts, branding, Supabase sync
assets/logo.png     — TRUE VENDO logo (circular, transparent)
assets/favicon.png  — favicon
supabase/schema.sql — database schema
admin/index.html    — /admin redirect
```

Built with vanilla HTML/CSS/JS — zero dependencies, works offline (cloud sync optional).

## 🔑 Client Licensing (Owner-only /admin)
- `#/admin/clients` — har shop owner (client) ki list: shop, owner, phone, plan, expiry, status
- **Add Client** → 11-digit activation code automatically banta hai (copy/message template ready)
- Client detail (`#/admin/clients/<id>`): owner details edit, **Rotate Code** (purana code turant band), plan change, **+30/+90/+1 saal/Unlimited**, expiry date, **Block / Unblock**, delete
- Shop owner ka app har 60s me code verify karta hai → expire / block / rotate hone par payment popup dikhta hai; naya code daalne par chalu
- Payment details: `js/app.js` me `const PAY = {...}` (UPI ID, WhatsApp number) — apni details daalein
- Owner Settings → **Plan & Activation** (code enter) aur **Demo Data Reset** (shop profile/plan/code nahi hatega)
- Setup: Supabase table `printos_licenses` (see `supabase/schema.sql`)
