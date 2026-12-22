-- ============================================================
-- CRAVELY - RAZORPAY PAYMENTS & SECURE PICKUP OTP MIGRATION
-- Preserves all existing tables and records.
-- ============================================================

-- 1. Add role to profiles for Staff Authorization
alter table public.profiles
  add column if not exists role text not null default 'student'
  check (role in ('student', 'staff', 'admin'));

-- 2. Extend orders table without breaking existing records
alter table public.orders
  add column if not exists order_reference text unique,
  add column if not exists payment_mode text not null default 'individual'
    check (payment_mode in ('individual', 'organizer', 'split')),
  add column if not exists event_name text,
  add column if not exists participant_count integer not null default 1
    check (participant_count > 0),
  add column if not exists pickup_status text not null default 'NONE'
    check (pickup_status in ('NONE', 'PENDING', 'VERIFIED')),
  add column if not exists picked_up_at timestamptz,
  add column if not exists updated_at timestamptz not null default now();

-- Safely widen orders.status check constraint
alter table public.orders drop constraint if exists orders_status_check;
alter table public.orders
  add constraint orders_status_check
  check (status in (
    'demo',
    'PENDING_PAYMENT',
    'PAID',
    'PREPARING',
    'READY_FOR_PICKUP',
    'PICKED_UP',
    'CANCELLED',
    'placed',
    'confirmed',
    'preparing',
    'out_for_delivery',
    'delivered',
    'cancelled'
  ));

drop trigger if exists orders_updated_at on public.orders;
create trigger orders_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

create index if not exists idx_orders_reference
  on public.orders(order_reference);

-- 3. Payments Table
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  razorpay_order_id text unique,
  razorpay_payment_id text unique,
  amount numeric(10, 2) not null check (amount > 0),
  currency text not null default 'INR',
  status text not null default 'CREATED'
    check (status in (
      'CREATED',
      'PENDING',
      'AUTHORIZED',
      'CAPTURED',
      'FAILED',
      'REFUNDED',
      'PARTIALLY_REFUNDED'
    )),
  payment_method text,
  failure_reason text,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_payments_order on public.payments(order_id, created_at desc);
create index if not exists idx_payments_user on public.payments(user_id, created_at desc);

drop trigger if exists payments_updated_at on public.payments;
create trigger payments_updated_at
before update on public.payments
for each row execute function public.set_updated_at();

-- 4. Group Payment Contributions Table
create table if not exists public.payment_contributions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  participant_name text not null,
  amount numeric(10, 2) not null check (amount > 0),
  payment_id uuid references public.payments(id) on delete set null,
  status text not null default 'PENDING'
    check (status in ('PENDING', 'PAID', 'FAILED')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (order_id, user_id)
);

create index if not exists idx_contributions_order on public.payment_contributions(order_id);

drop trigger if exists contributions_updated_at on public.payment_contributions;
create trigger contributions_updated_at
before update on public.payment_contributions
for each row execute function public.set_updated_at();

-- 5. Razorpay Idempotent Webhook Event Log
create table if not exists public.razorpay_webhook_events (
  event_id text primary key,
  event_type text not null,
  razorpay_order_id text,
  razorpay_payment_id text,
  payload jsonb not null default '{}',
  processed_at timestamptz not null default now()
);

-- 6. Secure Pickup Verifications Table
-- Never store plaintext OTPs. otp_hash is HMAC-SHA256; otp_encrypted is AES-256-GCM
-- for authenticated owner retrieval via trusted backend only.
create table if not exists public.pickup_verifications (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  otp_hash text not null,
  otp_encrypted text,
  expires_at timestamptz not null,
  attempts integer not null default 0 check (attempts >= 0),
  max_attempts integer not null default 5 check (max_attempts > 0),
  is_active boolean not null default true,
  verified_at timestamptz,
  verified_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_pickup_order_active
  on public.pickup_verifications(order_id, is_active);

-- 7. Row Level Security
alter table public.payments enable row level security;
alter table public.payment_contributions enable row level security;
alter table public.razorpay_webhook_events enable row level security;
alter table public.pickup_verifications enable row level security;

-- Users can read their own payments; all payment writes happen via trusted backend service_role
create policy "Users can read own payments"
on public.payments for select to authenticated
using (user_id = (select auth.uid()));

-- Users can read contributions for orders they participate in or own
create policy "Users can read own contributions"
on public.payment_contributions for select to authenticated
using (
  user_id = (select auth.uid())
  or exists (
    select 1 from public.orders o
    where o.id = payment_contributions.order_id
      and public.owns_profile(o.profile_id)
  )
);

-- Note: pickup_verifications & razorpay_webhook_events have NO public/authenticated SELECT policy
-- so otp_hash and webhook secrets/payloads are never exposed directly to the browser.
