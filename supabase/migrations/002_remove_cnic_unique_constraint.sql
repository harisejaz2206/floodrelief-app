-- Remove UNIQUE constraint from CNIC column to allow multiple donations per CNIC
ALTER TABLE donations DROP CONSTRAINT IF EXISTS donations_cnic_key;

-- Note: The index on CNIC will remain for faster lookups, but multiple records can have the same CNIC
