import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Blog {
  id: string
  slug: string
  title: string
  description: string
  thumbnail_url: string
  cover_image_url: string
  content: string
  published?: boolean
  featured?: boolean
  view_count?: number
  reading_time?: number
  tags?: string[]
  meta_title?: string
  meta_description?: string
  created_at: string
  updated_at?: string
}

export interface CreateBlogData {
  slug: string
  title: string
  description: string
  thumbnail_url: string
  cover_image_url: string
  content: string
  published?: boolean
  featured?: boolean
  tags?: string[]
  meta_title?: string
  meta_description?: string
}

export interface PersonalWork {
  id: string
  title: string
  description: string
  image_url: string
  grid_position: string // e.g., "col-span-4", "col-span-8"
  created_at: string
}

export interface CreatePersonalWorkData {
  title: string
  description: string
  image_url: string
  grid_position: string
} 