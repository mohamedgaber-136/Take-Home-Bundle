-- Bundle Builder products schema + seed data for Supabase
-- Run this entire script in Supabase SQL Editor.

begin;

create table if not exists public.products (
  id text primary key,
  name text not null,
  description text not null,
  image text not null,
  learn_more_content text,
  base_price numeric(10,2) not null,
  sale_price numeric(10,2),
  is_free boolean not null default false,
  discount_badge text,
  has_variants boolean not null default false,
  category text not null check (category in ('camera', 'plan', 'sensor', 'protection')),
  is_required boolean not null default false,
  billing_period text check (billing_period in ('mo', 'one-time')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_variants (
  id text primary key,
  product_id text not null references public.products(id) on delete cascade,
  name text not null,
  color_code text,
  image text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(product_id, name)
);

alter table public.product_variants add column if not exists image text;

-- Helpful indexes
create index if not exists idx_products_category on public.products(category);
create index if not exists idx_product_variants_product_id on public.product_variants(product_id);

-- RLS + read policies for anon/app clients
alter table public.products enable row level security;
alter table public.product_variants enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'products' and policyname = 'Allow read products'
  ) then
    create policy "Allow read products"
      on public.products for select
      to anon, authenticated
      using (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'product_variants' and policyname = 'Allow read product variants'
  ) then
    create policy "Allow read product variants"
      on public.product_variants for select
      to anon, authenticated
      using (true);
  end if;
end $$;

-- Upsert products (uses same values that were previously in bundleData.ts)
insert into public.products (
  id, name, description, image, learn_more_content, base_price, sale_price,
  is_free, discount_badge, has_variants, category, is_required, billing_period
)
values
  (
    'wyze-cam-v4',
    'Wyze Cam v4',
    'The clearest Wyze Cam ever made.',
    '/assets/products/product1.png',
    'Wyze Cam v4 is our latest flagship camera featuring stunning 2.5K resolution with a wider 116° field of view. It features an advanced image sensor that delivers vibrant Color Night Vision even in extremely low light, a built-in 70-lumen spotlight, and a 80dB siren. IP65 weather resistance means you can mount it anywhere indoors or outdoors.',
    35.98,
    27.98,
    false,
    'Save 22%',
    true,
    'camera',
    false,
    null
  ),
  (
    'wyze-cam-pan-v3',
    'Wyze Cam Pan v3',
    '360° pan and 180° tilt security camera.',
    '/assets/products/product2.png',
    'Wyze Cam Pan v3 is a pan-tilt-zoom indoor/outdoor smart home camera. With 1080p HD, color night vision, and motion tracking, you never miss a beat. Pan 360° and tilt 180° to capture the entire room, and use Privacy Mode to turn the camera lens downward when you want privacy.',
    39.98,
    34.98,
    false,
    'Save 12%',
    true,
    'camera',
    false,
    null
  ),
  (
    'wyze-cam-floodlight-v2',
    'Wyze Cam Floodlight v2',
    '2K floodlight camera with a 160° wide-angle view for your garage.',
    '/assets/products/product3.png',
    'Light up the night with 2000 lumens of super-bright LED floodlights. This hardwired camera features 2K HD resolution, an extra-wide 160-degree field of view, customized detection zones, and a 105dB siren to ward off uninvited guests.',
    89.98,
    69.98,
    false,
    'Save 22%',
    true,
    'camera',
    false,
    null
  ),
  (
    'wyze-duo-cam-doorbell',
    'Wyze Duo Cam Doorbell',
    'Two cameras. Two views. Double the porch protection.',
    '/assets/products/product4.png',
    'The Wyze Duo Cam Doorbell combines a main front-facing 2K camera with a secondary bottom-facing camera to eliminate blind spots. Receive specialized notifications for packages and people. Battery powered or hardwired with an included chime.',
    69.98,
    null,
    false,
    null,
    false,
    'camera',
    false,
    null
  ),
  (
    'wyze-battery-cam-pro',
    'Wyze Battery Cam Pro',
    'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
    '/assets/products/product5.png',
    'Go completely wire-free with a removable, rechargeable battery pack. Features ultra-sharp 2.5K HDR resolution, dual-band Wi-Fi for superior range, radar-powered motion detection, and integrated spotlight.',
    89.98,
    null,
    false,
    null,
    true,
    'camera',
    false,
    null
  ),
  (
    'cam-unlimited',
    'Cam Unlimited',
    'Unlimited cameras, 14-day cloud recording, smart AI person/package/pet alerts, and friendly security support.',
    '/assets/icons/logo_hms_new 1.svg',
    'Our top-tier plan covers every camera in your home. Get intelligent notifications, continuous recording storage, emergency response features, and premium discounts on future products.',
    12.99,
    9.99,
    false,
    'Save 23%',
    false,
    'plan',
    false,
    'mo'
  ),
  (
    'cam-plus',
    'Cam Plus (Single Cam)',
    'Core smart alerts and cloud storage for a single camera. Perfect for getting started.',
    '/assets/icons/logo_hms_new 1.svg',
    'Upgrade a single camera to receive unlimited recording duration, back-to-back events, and general person/vehicle/package smart notifications.',
    3.99,
    2.99,
    false,
    'Save 25%',
    false,
    'plan',
    false,
    'mo'
  ),
  (
    'wyze-sense-motion-sensor',
    'Wyze Sense Motion Sensor',
    'Detects motion up to 30 feet. Wall-mountable, pet-friendly, and instant phone alerts.',
    '/assets/icons/icon2.svg',
    'Perfect for hallway, living room, or entryway coverage. Avoid pet false alarms with custom height configurations and trigger lights or cameras to turn on when motion is detected.',
    29.99,
    null,
    false,
    null,
    false,
    'sensor',
    false,
    null
  ),
  (
    'wyze-sense-entry-sensor',
    'Wyze Sense Entry Sensor (3-pack)',
    'Know when doors, windows, or cabinets are opened. Easy peel-and-stick installation.',
    '/assets/icons/icon2.svg',
    'Stay notified on your phone the instant any window or door opens. Can be set to trigger custom camera clips or sirens, giving you peace of mind.',
    24.99,
    null,
    false,
    null,
    false,
    'sensor',
    false,
    null
  ),
  (
    'wyze-sense-hub',
    'Wyze Sense Hub (Required)',
    'The brain of your security system. Connects all sensors to your Wi-Fi router. Included FREE with any sensor.',
    '/assets/icons/icon1.svg',
    'The central station for all your Wyze security sensors. Supports up to 100 sensors simultaneously. Features built-in battery backup (lasts up to 24 hours during power outages) and a high-decibel siren.',
    29.92,
    null,
    true,
    null,
    false,
    'sensor',
    true,
    null
  ),
  (
    'wyze-microsd-card-256gb',
    'Wyze MicroSD Card (256GB)',
    'High-endurance microSD card optimized for continuous 24/7 video recording in security cameras.',
    '/assets/icons/icon1.svg',
    'Never miss a detail with local continuous recording. This Class 10, UHS-I U3 high-endurance card is built to withstand extreme temperatures and continuous rewrite cycles.',
    20.98,
    null,
    false,
    null,
    false,
    'protection',
    false,
    null
  ),
  (
    'wyze-outdoor-power-adapter',
    'Wyze Outdoor Power Adapter',
    'Weatherproof USB power cable and adapter. Safely power your cameras outside in any weather.',
    '/assets/icons/icon1.svg',
    'An IP67-rated weather-resistant power supply with a 12.5-foot cable, designed specifically to keep your Wyze Cam powered and running continuously through rain, snow, and heat.',
    19.99,
    null,
    false,
    null,
    false,
    'protection',
    false,
    null
  )
on conflict (id) do update set
  name = excluded.name,
  description = excluded.description,
  image = excluded.image,
  learn_more_content = excluded.learn_more_content,
  base_price = excluded.base_price,
  sale_price = excluded.sale_price,
  is_free = excluded.is_free,
  discount_badge = excluded.discount_badge,
  has_variants = excluded.has_variants,
  category = excluded.category,
  is_required = excluded.is_required,
  billing_period = excluded.billing_period,
  updated_at = now();

-- Upsert variants
insert into public.product_variants (id, product_id, name, color_code, image)
values
  ('wyze-cam-v4-white', 'wyze-cam-v4', 'White', '#FFFFFF', '/assets/products/product1.png'),
  ('wyze-cam-v4-grey', 'wyze-cam-v4', 'Grey', '#8E8E93', '/assets/products/product1.png'),
  ('wyze-cam-v4-black', 'wyze-cam-v4', 'Black', '#1C1C1E', '/assets/products/product1.png'),

  ('wyze-cam-pan-v3-white', 'wyze-cam-pan-v3', 'White', '#FFFFFF', '/assets/products/product2.png'),
  ('wyze-cam-pan-v3-black', 'wyze-cam-pan-v3', 'Black', '#1C1C1E', '/assets/products/product2.png'),

  ('wyze-cam-floodlight-v2-white', 'wyze-cam-floodlight-v2', 'White', '#FFFFFF', '/assets/products/product3.png'),
  ('wyze-cam-floodlight-v2-black', 'wyze-cam-floodlight-v2', 'Black', '#1C1C1E', '/assets/products/product3.png'),

  ('wyze-battery-cam-pro-white', 'wyze-battery-cam-pro', 'White', '#FFFFFF', '/assets/products/product5.png'),
  ('wyze-battery-cam-pro-black', 'wyze-battery-cam-pro', 'Black', '#1C1C1E', '/assets/products/product5.png')
on conflict (id) do update set
  product_id = excluded.product_id,
  name = excluded.name,
  color_code = excluded.color_code,
  image = excluded.image,
  updated_at = now();

commit;
