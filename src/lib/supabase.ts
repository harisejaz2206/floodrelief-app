import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      donations: {
        Row: {
          id: string
          cnic: string
          name: string | null
          phone: string | null
          donation_type: string[]
          created_at: string
        }
        Insert: {
          id?: string
          cnic: string
          name?: string | null
          phone?: string | null
          donation_type: string[]
          created_at?: string
        }
        Update: {
          id?: string
          cnic?: string
          name?: string | null
          phone?: string | null
          donation_type?: string[]
          created_at?: string
        }
      }
    }
  }
}
