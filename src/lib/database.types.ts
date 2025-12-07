export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      todos: {
        Row: {
          id: string
          user_id: string
          title: string
          is_complete: boolean
          created_at: string
          date: string | null
          description: string | null
          category: "work" | "study" | "personal" | "ideas" | "projects" | null
          status: "pending" | "completed"
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          is_complete?: boolean
          created_at?: string
          date?: string | null
          description?: string | null
          category?: "work" | "study" | "personal" | "ideas" | "projects" | null
          status?: "pending" | "completed"
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          is_complete?: boolean
          created_at?: string
          date?: string | null
          description?: string | null
          category?: "work" | "study" | "personal" | "ideas" | "projects" | null
          status?: "pending" | "completed"
        }
        Relationships: []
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
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Todo = Database["public"]["Tables"]["todos"]["Row"]



