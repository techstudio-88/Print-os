# 🖨️ TRUE VENDO · Print OS — Printing Studio Management Software

**Theme:** Red & White · **Logo:** TRUE VENDO (changeable from Admin Panel) · **Cloud:** Supabase (via Vercel API)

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
  - ☁️ **Cloud Sync** — per-shop data, Test Connection, Push/Pull, auto-sync toggle (keys server par)

### 🎨 UI & Animation
- **Red & White** premium theme (client requirement) + dark mode toggle
- TRUE VENDO logo in sidebar, splash screen, favicon & invoices
- Animated splash/boot loader, floating gradient blobs, grid overlay
- Every card, button, nav item & page is animated (stagger fade-up, hover lifts, shimmer, stripes)
- Collapsible sidebar, sticky taskbar with live clock, global search (`/` shortcut), notifications
- Toast notifications, modals, confetti celebrations
- Fully responsive (mobile sidebar drawer)

## ☁️ Deploy on Vercel + Supabase (secure setup)

Browser mein koi database key nahi hoti. Saara database access Vercel ke **serverless API** (`/api/*`) se hota hai.

### 1. Supabase (ek hi project, `printos_*` tables)
- SQL Editor me [`supabase/schema.sql`](supabase/schema.sql) run karein (tables + RLS lock). Hotel ke `arena_*` tables ko ye touch nahi karta.
- Har install ka apna `shopId` hai → har shop ka data uski alag row (`shop:<id>`) me save hota hai, shops ka data mix nahi hota.

### 2. Vercel
1. Vercel → **Add New Project** → GitHub repo `techstudio-88/Print-os` import karein (Framework: **Other**, no build command).
2. **Settings → Environment Variables** me add karein:
   - `SUPABASE_URL` = `https://ypqzwkbiwnhefqqtqgog.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY` = Supabase → Project Settings → API → **service_role** key (secret — kisi ko na dikhayein, chat/GitHub me na daalein)
   - `ADMIN_PASSWORD` = aapka admin password (default `codvex.dev`)
3. **Deployments → Redeploy** karein.
4. Check: `https://<your-site>/api/health` → `"supabaseConfigured": true` aana chahiye.

### 3. Branch
Vercel ko wo branch deploy karne do jisme ye code ho (Production Branch = `main`, ya is PR ko merge karein).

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
js/app.js           — SPA router, pages, charts, branding, cloud sync client
api/                — Vercel serverless functions (license, state, admin, health)
lib/server.js       — server helpers (Supabase service client, rate limit)
vercel.json         — Vercel static config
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
- Codes Vercel API se verify hote hain; admin actions password-protected server endpoints se chalte hain
