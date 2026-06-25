CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INTEGER NOT NULL DEFAULT 1,
  message TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "insert_bookings" ON bookings FOR INSERT
  TO anon WITH CHECK (true);
CREATE POLICY "select_bookings" ON bookings FOR SELECT
  TO anon USING (true);
CREATE POLICY "update_bookings" ON bookings FOR UPDATE
  TO anon USING (true) WITH CHECK (true);
CREATE POLICY "delete_bookings" ON bookings FOR DELETE
  TO anon USING (true);
