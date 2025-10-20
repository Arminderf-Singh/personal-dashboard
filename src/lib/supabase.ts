export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      // Add your table definitions here based on your Supabase schema
      // Example:
      users: {
        Row: {
          id: string
          email: string
          // other fields...
        }
        Insert: {
          id?: string
          email: string
          // other fields...
        }
        Update: {
          id?: string
          email?: string
          // other fields...
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}