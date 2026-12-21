
-- ============================================================
-- CRAVELY - CAMPUS FOOD SOCIAL PLATFORM
-- Target schema for a fresh Supabase project
-- Authentication is prepared, but not required yet.
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- 1. PROFILES
-- ------------------------------------------------------------

create table if not exists public.profiles (
    id uuid primary key default gen_random_uuid(),
    auth_user_id uuid unique references auth.users(id) on delete set null,
    full_name text not null,
    username text unique,
    avatar_url text,
    bio text,
    campus text not null,
    hostel text,
    department text,
    year_of_study integer,
    diet_preference text default 'veg'
        check (diet_preference in ('veg','non_veg','vegan','eggetarian','other')),
    spice_preference text default 'medium'
        check (spice_preference in ('mild','medium','hot','extra_hot')),
    favorite_cuisines text[] not null default '{}',
    is_demo boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 2. COMMUNITIES
-- ------------------------------------------------------------

create table if not exists public.communities (
    id text primary key,
    name text not null,
    slug text unique,
    tagline text not null,
    category text not null,
    description text not null,
    cover_image_url text,
    creator_profile_id uuid references public.profiles(id) on delete set null,
    is_public boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- A user can join many communities.
create table if not exists public.community_members (
    community_id text references public.communities(id) on delete cascade,
    profile_id uuid references public.profiles(id) on delete cascade,
    role text not null default 'member'
        check (role in ('member','moderator','admin')),
    joined_at timestamptz not null default now(),
    primary key (community_id, profile_id)
);

-- ------------------------------------------------------------
-- 3. SOCIAL POSTS
-- ------------------------------------------------------------

create table if not exists public.community_posts (
    id uuid primary key default gen_random_uuid(),
    community_id text references public.communities(id) on delete set null,
    author_profile_id uuid references public.profiles(id) on delete cascade,
    author_name text not null,
    dish_name text not null,
    comment text not null,
    image_url text,
    rating integer default 5 check (rating between 1 and 5),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists public.post_likes (
    post_id uuid references public.community_posts(id) on delete cascade,
    profile_id uuid references public.profiles(id) on delete cascade,
    created_at timestamptz not null default now(),
    primary key (post_id, profile_id)
);

create table if not exists public.post_comments (
    id uuid primary key default gen_random_uuid(),
    post_id uuid not null references public.community_posts(id) on delete cascade,
    profile_id uuid references public.profiles(id) on delete set null,
    comment text not null,
    created_at timestamptz not null default now()
);

create table if not exists public.follows (
    follower_id uuid references public.profiles(id) on delete cascade,
    following_id uuid references public.profiles(id) on delete cascade,
    created_at timestamptz not null default now(),
    primary key (follower_id, following_id),
    check (follower_id <> following_id)
);

-- ------------------------------------------------------------
-- 4. FAVORITE FOOD COMBINATIONS
-- ------------------------------------------------------------

create table if not exists public.favorite_combos (
    id uuid primary key default gen_random_uuid(),
    profile_id uuid not null references public.profiles(id) on delete cascade,
    food_item_id text not null,
    food_name text not null,
    selected_options jsonb not null default '{}',
    total_price numeric(10,2) not null check (total_price >= 0),
    created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 5. CELEBRATIONS AND EVENTS
-- ------------------------------------------------------------

create table if not exists public.celebrations (
    id text primary key,
    creator_profile_id uuid references public.profiles(id) on delete set null,
    title text not null,
    event_type text not null,
    event_date date not null,
    location text not null,
    guest_count integer not null default 1 check (guest_count > 0),
    budget_per_person numeric(10,2) not null
        check (budget_per_person >= 0),
    description text,
    status text not null default 'planned'
        check (status in ('planned','confirmed','completed','cancelled')),
    created_at timestamptz not null default now()
);

create table if not exists public.event_participants (
    event_id text references public.celebrations(id) on delete cascade,
    profile_id uuid references public.profiles(id) on delete cascade,
    invitation_status text not null default 'invited'
        check (invitation_status in ('invited','accepted','declined')),
    joined_at timestamptz not null default now(),
    primary key (event_id, profile_id)
);

-- ------------------------------------------------------------
-- 6. RESTAURANTS AND MENUS
-- ------------------------------------------------------------

create table if not exists public.restaurants (
    id text primary key,
    name text not null,
    description text,
    image_url text,
    cuisine text,
    campus text,
    address text,
    latitude double precision,
    longitude double precision,
    rating numeric(2,1) check (rating between 0 and 5),
    delivery_time_minutes integer,
    is_open boolean not null default true,
    created_at timestamptz not null default now()
);

create table if not exists public.menu_items (
    id text primary key,
    restaurant_id text not null references public.restaurants(id) on delete cascade,
    name text not null,
    description text,
    category text,
    image_url text,
    price numeric(10,2) not null check (price >= 0),
    is_vegetarian boolean,
    is_available boolean not null default true,
    customization_options jsonb not null default '[]',
    created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 7. OFFERS
-- ------------------------------------------------------------

create table if not exists public.offers (
    id text primary key,
    title text not null,
    description text,
    coupon_code text unique,
    discount_type text not null
        check (discount_type in ('percentage','flat')),
    discount_value numeric(10,2) not null check (discount_value >= 0),
    minimum_order_value numeric(10,2) not null default 0,
    maximum_discount numeric(10,2),
    valid_from timestamptz,
    valid_until timestamptz,
    is_active boolean not null default true,
    created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 8. ORDERS
-- ------------------------------------------------------------

create table if not exists public.orders (
    id uuid primary key default gen_random_uuid(),
    profile_id uuid references public.profiles(id) on delete set null,
    subtotal numeric(10,2) not null check (subtotal >= 0),
    discount numeric(10,2) not null default 0 check (discount >= 0),
    delivery_fee numeric(10,2) not null default 0 check (delivery_fee >= 0),
    total numeric(10,2) not null check (total >= 0),
    coupon_code text,
    order_type text not null default 'solo'
        check (order_type in ('solo','group')),
    status text not null default 'demo'
        check (status in ('demo','placed','confirmed','preparing',
                          'out_for_delivery','delivered','cancelled')),
    restaurant_id text references public.restaurants(id) on delete set null,
    delivery_address text,
    created_at timestamptz not null default now()
);

create table if not exists public.order_items (
    id uuid primary key default gen_random_uuid(),
    order_id uuid not null references public.orders(id) on delete cascade,
    food_item_id text,
    food_name text not null,
    quantity integer not null check (quantity > 0),
    unit_price numeric(10,2) not null check (unit_price >= 0),
    selected_options jsonb not null default '{}',
    created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 9. NOTIFICATIONS
-- ------------------------------------------------------------

create table if not exists public.notifications (
    id uuid primary key default gen_random_uuid(),
    profile_id uuid not null references public.profiles(id) on delete cascade,
    title text not null,
    message text not null,
    notification_type text not null default 'general',
    reference_id text,
    is_read boolean not null default false,
    created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 10. CAMPUS MAP PLACES
-- ------------------------------------------------------------

create table if not exists public.campus_places (
    id text primary key,
    campus text not null,
    name text not null,
    place_type text not null,
    description text,
    latitude double precision not null,
    longitude double precision not null,
    image_url text,
    created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 11. INDEXES
-- ------------------------------------------------------------

create index if not exists idx_profiles_campus
    on public.profiles(campus);

create index if not exists idx_communities_category
    on public.communities(category);

create index if not exists idx_members_profile
    on public.community_members(profile_id);

create index if not exists idx_posts_community_created
    on public.community_posts(community_id, created_at desc);

create index if not exists idx_posts_author
    on public.community_posts(author_profile_id);

create index if not exists idx_comments_post
    on public.post_comments(post_id, created_at);

create index if not exists idx_follows_following
    on public.follows(following_id);

create index if not exists idx_combos_profile
    on public.favorite_combos(profile_id);

create index if not exists idx_events_date
    on public.celebrations(event_date);

create index if not exists idx_event_participants_profile
    on public.event_participants(profile_id);

create index if not exists idx_menu_restaurant
    on public.menu_items(restaurant_id);

create index if not exists idx_orders_profile_created
    on public.orders(profile_id, created_at desc);

create index if not exists idx_order_items_order
    on public.order_items(order_id);

create index if not exists idx_notifications_profile
    on public.notifications(profile_id, created_at desc);

create index if not exists idx_campus_places_campus
    on public.campus_places(campus);

-- ------------------------------------------------------------
-- 12. UPDATED_AT TRIGGER
-- ------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists communities_updated_at on public.communities;
create trigger communities_updated_at
before update on public.communities
for each row execute function public.set_updated_at();

drop trigger if exists posts_updated_at on public.community_posts;
create trigger posts_updated_at
before update on public.community_posts
for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- 13. RLS HELPER
-- ------------------------------------------------------------

create or replace function public.owns_profile(target_profile_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (
        select 1
        from public.profiles p
        where p.id = target_profile_id
          and p.auth_user_id = (select auth.uid())
    );
$$;

revoke all on function public.owns_profile(uuid) from public;
grant execute on function public.owns_profile(uuid) to authenticated;

-- ------------------------------------------------------------
-- 14. ENABLE ROW LEVEL SECURITY
-- ------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.communities enable row level security;
alter table public.community_members enable row level security;
alter table public.community_posts enable row level security;
alter table public.post_likes enable row level security;
alter table public.post_comments enable row level security;
alter table public.follows enable row level security;
alter table public.favorite_combos enable row level security;
alter table public.celebrations enable row level security;
alter table public.event_participants enable row level security;
alter table public.restaurants enable row level security;
alter table public.menu_items enable row level security;
alter table public.offers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.notifications enable row level security;
alter table public.campus_places enable row level security;

-- ------------------------------------------------------------
-- 15. PUBLIC READ POLICIES
-- ------------------------------------------------------------

create policy "Public can read profiles"
on public.profiles for select to anon, authenticated
using (true);

create policy "Public can read communities"
on public.communities for select to anon, authenticated
using (is_public = true);

create policy "Public can read community memberships"
on public.community_members for select to anon, authenticated
using (true);

create policy "Public can read posts"
on public.community_posts for select to anon, authenticated
using (true);

create policy "Public can read likes"
on public.post_likes for select to anon, authenticated
using (true);

create policy "Public can read comments"
on public.post_comments for select to anon, authenticated
using (true);

create policy "Public can read restaurants"
on public.restaurants for select to anon, authenticated
using (true);

create policy "Public can read menu items"
on public.menu_items for select to anon, authenticated
using (true);

create policy "Public can read active offers"
on public.offers for select to anon, authenticated
using (is_active = true);

create policy "Public can read campus places"
on public.campus_places for select to anon, authenticated
using (true);

create policy "Public can read celebrations"
on public.celebrations for select to anon, authenticated
using (true);

create policy "Public can read event participants"
on public.event_participants for select to authenticated
using (true);

-- ------------------------------------------------------------
-- 16. AUTHENTICATED OWNER POLICIES
-- These become usable when Supabase Auth is implemented.
-- ------------------------------------------------------------

create policy "Users can create own profile"
on public.profiles for insert to authenticated
with check (auth_user_id = (select auth.uid()));

create policy "Users can update own profile"
on public.profiles for update to authenticated
using (auth_user_id = (select auth.uid()))
with check (auth_user_id = (select auth.uid()));

create policy "Users can create communities"
on public.communities for insert to authenticated
with check (creator_profile_id is null
    or public.owns_profile(creator_profile_id));

create policy "Creators can update communities"
on public.communities for update to authenticated
using (public.owns_profile(creator_profile_id))
with check (public.owns_profile(creator_profile_id));

create policy "Users can join communities"
on public.community_members for insert to authenticated
with check (public.owns_profile(profile_id));

create policy "Users can leave communities"
on public.community_members for delete to authenticated
using (public.owns_profile(profile_id));

create policy "Authors can create posts"
on public.community_posts for insert to authenticated
with check (public.owns_profile(author_profile_id));

create policy "Authors can update posts"
on public.community_posts for update to authenticated
using (public.owns_profile(author_profile_id))
with check (public.owns_profile(author_profile_id));

create policy "Authors can delete posts"
on public.community_posts for delete to authenticated
using (public.owns_profile(author_profile_id));

create policy "Users can like as themselves"
on public.post_likes for insert to authenticated
with check (public.owns_profile(profile_id));

create policy "Users can remove own likes"
on public.post_likes for delete to authenticated
using (public.owns_profile(profile_id));

create policy "Users can comment as themselves"
on public.post_comments for insert to authenticated
with check (public.owns_profile(profile_id));

create policy "Users can delete own comments"
on public.post_comments for delete to authenticated
using (public.owns_profile(profile_id));

create policy "Users can follow as themselves"
on public.follows for insert to authenticated
with check (public.owns_profile(follower_id));

create policy "Users can unfollow"
on public.follows for delete to authenticated
using (public.owns_profile(follower_id));

create policy "Users can manage own combos"
on public.favorite_combos for all to authenticated
using (public.owns_profile(profile_id))
with check (public.owns_profile(profile_id));

create policy "Users can create celebrations"
on public.celebrations for insert to authenticated
with check (public.owns_profile(creator_profile_id));

create policy "Creators can update celebrations"
on public.celebrations for update to authenticated
using (public.owns_profile(creator_profile_id))
with check (public.owns_profile(creator_profile_id));

create policy "Users can RSVP themselves"
on public.event_participants for insert to authenticated
with check (public.owns_profile(profile_id));

create policy "Users can update own RSVP"
on public.event_participants for update to authenticated
using (public.owns_profile(profile_id))
with check (public.owns_profile(profile_id));

create policy "Users can create orders"
on public.orders for insert to authenticated
with check (public.owns_profile(profile_id));

create policy "Users can read own orders"
on public.orders for select to authenticated
using (public.owns_profile(profile_id));

create policy "Users can read own order items"
on public.order_items for select to authenticated
using (
    exists (
        select 1 from public.orders o
        where o.id = order_items.order_id
          and public.owns_profile(o.profile_id)
    )
);

create policy "Users can add items to own orders"
on public.order_items for insert to authenticated
with check (
    exists (
        select 1 from public.orders o
        where o.id = order_items.order_id
          and public.owns_profile(o.profile_id)
    )
);

create policy "Users can read own notifications"
on public.notifications for select to authenticated
using (public.owns_profile(profile_id));

create policy "Users can update own notifications"
on public.notifications for update to authenticated
using (public.owns_profile(profile_id))
with check (public.owns_profile(profile_id));

-- ============================================================
-- END OF CRAVELY SCHEMA
-- ============================================================
