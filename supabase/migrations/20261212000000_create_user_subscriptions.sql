-- ==============================================================================
-- Tabla de suscripciones y cuotas mensuales por usuario (RLS estricto)
-- ==============================================================================

create table if not exists public.user_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan_id text not null default 'free' check (plan_id in ('free', 'pro', 'premium')),
  billing_period text check (billing_period in ('monthly', 'yearly')),
  product_id text,
  started_at timestamptz,
  expires_at timestamptz,
  trial_active boolean not null default false,
  trial_used boolean not null default false,
  meal_scans_month text not null default to_char(timezone('utc', now()), 'YYYY-MM'),
  meal_scans_used integer not null default 0,
  will_renew boolean not null default false,
  store_source text not null default 'none',
  last_verified_at timestamptz,
  updated_at timestamptz not null default timezone('utc'::text, now())
);

alter table public.user_subscriptions enable row level security;

drop policy if exists "Users can view own subscription" on public.user_subscriptions;
create policy "Users can view own subscription"
  on public.user_subscriptions
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own subscription" on public.user_subscriptions;
create policy "Users can insert own subscription"
  on public.user_subscriptions
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own subscription" on public.user_subscriptions;
create policy "Users can update own subscription"
  on public.user_subscriptions
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
