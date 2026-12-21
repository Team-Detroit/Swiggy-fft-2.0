-- Cravely (Campus Bites) Supabase Schema
-- Run this in your Supabase SQL editor to enable cloud persistence.

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  campus text not null,
  hostel text,
  diet_preference text default 'veg',
  spice_preference text default 'medium',
  favorite_cuisines text[] default '{}',
  updated_at timestamptz default now()
);

create table if not exists public.favorite_combos (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  food_item_id text not null,
  food_name text not null,
  selected_options jsonb not null default '{}',
  total_price numeric(10, 2) not null,
  created_at timestamptz default now()
);

create table if not exists public.communities (
  id text primary key,
  name text not null,
  tagline text not null,
  category text not null,
  description text not null,
  member_count integer default 1,
  is_joined boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  community_id text references public.communities(id) on delete cascade,
  author_name text not null,
  dish_name text not null,
  comment text not null,
  rating integer check (rating between 1 and 5) default 5,
  created_at timestamptz default now()
);

create table if not exists public.celebrations (
  id text primary key,
  title text not null,
  event_type text not null,
  event_date date not null,
  location text not null,
  guest_count integer not null,
  budget_per_person numeric(10, 2) not null,
  guests jsonb not null default '[]',
  created_at timestamptz default now()
);

create table if not exists public.orders (
  id text primary key,
  items jsonb not null,
  subtotal numeric(10, 2) not null,
  discount numeric(10, 2) default 0,
  total numeric(10, 2) not null,
  coupon_code text,
  order_type text default 'solo',
  status text default 'Delivered (Demo)',
  created_at timestamptz default now()
);
