/*
# Create quote_requests table (single-tenant, no auth)

1. New Tables
- `quote_requests`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `name` (text, not null) - customer full name from the quote popup form
  - `email` (text, not null) - customer email for follow-up
  - `phone` (text) - customer phone number
  - `city` (text) - customer city
  - `service_type` (text) - selected cleaning service
  - `preferred_date` (date) - preferred cleaning date
  - `message` (text) - optional extra notes
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `quote_requests`.
- Grant INSERT to anon + authenticated so the public quote form can submit.
- No SELECT/UPDATE/DELETE for anon/authenticated: submissions are write-only
  for visitors; only staff with service_role can read them.
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  city text,
  service_type text,
  preferred_date date,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, phone, city, service_type, preferred_date, message)
  ON quote_requests TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a quote request" ON quote_requests;
CREATE POLICY "Anyone can submit a quote request"
ON quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
