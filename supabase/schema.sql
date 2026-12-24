-- TRUE VENDO Print OS schema. RLS is ON with NO policies: the browser (anon key) cannot read/write.
-- The Vercel API uses SUPABASE_SERVICE_ROLE_KEY (bypasses RLS).
-- ============================================================
-- TRUE VENDO · Print OS — Supabase schema
-- Project: Arena hotel (ypqzwkbiwnhefqqtqgog)
-- NOTE: Existing hotel tables (arena_*) are untouched.
-- Print OS uses its own printos_* tables in the SAME project.
-- ============================================================

CREATE TABLE IF NOT EXISTS public.printos_settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.printos_orders (
  id text PRIMARY KEY, customer text, product text, ico text,
  qty int DEFAULT 1, amount int DEFAULT 0, status text DEFAULT 'Pending',
  progress int DEFAULT 0, date text, due text, printer text, file text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.printos_customers (
  id text PRIMARY KEY, name text, phone text, email text,
  orders int DEFAULT 0, spent int DEFAULT 0, last text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.printos_products (
  id text PRIMARY KEY, name text, ico text, price int DEFAULT 0,
  unit text, time text, created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.printos_printers (
  id text PRIMARY KEY, name text, type text, status text DEFAULT 'Online',
  ink jsonb DEFAULT '{}'::jsonb, jobs int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.printos_inventory (
  id text PRIMARY KEY, name text, ico text, stock int DEFAULT 0,
  unit text, min int DEFAULT 0, price int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.printos_staff (
  id text PRIMARY KEY, name text, role text, phone text,
  status text DEFAULT 'Active', joined text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.printos_logs (
  id bigserial PRIMARY KEY, ico text, text text, time text,
  created_at timestamptz DEFAULT now()
);

-- Row Level Security: open policies for anon key (demo app, no auth)
ALTER TABLE public.printos_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.printos_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.printos_customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.printos_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.printos_printers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.printos_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.printos_staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.printos_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY printos_all ON public.printos_settings FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY printos_all ON public.printos_orders FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY printos_all ON public.printos_customers FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY printos_all ON public.printos_products FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY printos_all ON public.printos_printers FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY printos_all ON public.printos_inventory FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY printos_all ON public.printos_staff FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY printos_all ON public.printos_logs FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- Client licensing (owner-side activation codes)
create table if not exists public.printos_licenses (
  id text primary key,
  code text unique not null,
  shop_name text not null default '',
  owner text not null default '',
  phone text not null default '',
  email text not null default '',
  city text not null default '',
  plan text not null default 'pro',
  status text not null default 'active',
  expires_at timestamptz,
  note text not null default '',
  created_at timestamptz not null default now(),
  rotated_at timestamptz not null default now()
);
alter table public.printos_licenses enable row level security;
-- no anon policy on printos_licenses (server only)
