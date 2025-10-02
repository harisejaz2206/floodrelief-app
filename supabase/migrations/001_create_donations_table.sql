-- Create donations table
CREATE TABLE IF NOT EXISTS donations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  cnic VARCHAR(15) NOT NULL UNIQUE,
  name VARCHAR(255),
  phone VARCHAR(20),
  donation_type TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on CNIC for faster lookups
CREATE INDEX IF NOT EXISTS idx_donations_cnic ON donations(cnic);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_donations_created_at ON donations(created_at DESC);

-- Enable Row Level Security
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access
CREATE POLICY "Allow public read access" ON donations
  FOR SELECT USING (true);

-- Create policy for public insert access
CREATE POLICY "Allow public insert access" ON donations
  FOR INSERT WITH CHECK (true);

-- Create policy for public update access (in case needed for corrections)
CREATE POLICY "Allow public update access" ON donations
  FOR UPDATE USING (true);

-- Grant necessary permissions
GRANT ALL ON donations TO anon;
GRANT ALL ON donations TO authenticated;
