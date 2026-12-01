create extension if not exists pgcrypto;

create table if not exists public.store_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  delivery_address text not null,
  delivery_city text not null,
  delivery_state text not null,
  delivery_postcode text,
  delivery_notes text,
  items jsonb not null check (jsonb_typeof(items) = 'array'),
  currency text not null default 'NGN' check (currency = 'NGN'),
  subtotal_kobo bigint not null check (subtotal_kobo >= 0),
  delivery_fee_kobo bigint not null check (delivery_fee_kobo >= 0),
  discount_kobo bigint not null default 0 check (discount_kobo >= 0),
  total_kobo bigint not null check (total_kobo >= 0),
  payment_reference text unique,
  payment_status text not null default 'pending'
    check (payment_status in ('pending','processing','paid','failed','refunded')),
  fulfilment_status text not null default 'unfulfilled'
    check (fulfilment_status in ('unfulfilled','processing','shipped','delivered','cancelled')),
  payment_channel text,
  paid_at timestamptz,
  paystack_transaction_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists store_orders_created_at_idx on public.store_orders (created_at desc);
create index if not exists store_orders_payment_status_idx on public.store_orders (payment_status);
create index if not exists store_orders_fulfilment_status_idx on public.store_orders (fulfilment_status);

create table if not exists public.store_payment_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'paystack',
  event_id text not null unique,
  event_type text not null,
  payment_reference text,
  payload jsonb not null,
  processed_at timestamptz not null default now()
);

alter table public.store_orders enable row level security;
alter table public.store_payment_events enable row level security;

comment on table public.store_orders is 'Private store order records. Accessed only by trusted server-side code using the Supabase service role.';
comment on table public.store_payment_events is 'Idempotency log for verified payment provider webhook events. Private server-side access only.';
