# Supabase Setup Guide

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Database Setup

### 1. Run Migration

Execute the migration file to create the donations table:

```sql
-- File: supabase/migrations/001_create_donations_table.sql
-- This creates the donations table with RLS policies for public access
```

### 2. Table Schema

The `donations` table includes:
- `id`: UUID primary key (auto-generated)
- `cnic`: VARCHAR(15) unique identifier for Pakistani CNIC
- `name`: VARCHAR(255) optional donor name
- `phone`: VARCHAR(20) optional phone number
- `donation_type`: TEXT[] array of donation types
- `created_at`: TIMESTAMP with timezone (auto-generated)

### 3. Row Level Security (RLS)

The following policies are configured:
- **Public Read Access**: Anyone can view donation records
- **Public Insert Access**: Anyone can create new donation records
- **Public Update Access**: Anyone can update existing records (for corrections)

## Local Development

### Option 1: Use Supabase CLI (Recommended)

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Login to Supabase:
```bash
supabase login
```

3. Link your project:
```bash
supabase link --project-ref your-project-ref
```

4. Run migrations:
```bash
supabase db push
```

### Option 2: Manual Setup

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase/migrations/001_create_donations_table.sql`
4. Execute the SQL

## Testing

The app now uses real Supabase queries instead of mock data:
- ✅ CNIC duplicate checking
- ✅ Donation recording
- ✅ Record searching
- ✅ Error handling

## Security Notes

- RLS policies are set to public access for now
- Consider implementing authentication for production use
- Monitor usage and consider rate limiting for public endpoints
