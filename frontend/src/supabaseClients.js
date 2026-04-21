import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://rsuxnoghgxtrzgticzub.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJzdXhub2doZ3h0cnpndGljenViIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1MDY4NDAsImV4cCI6MjA5MjA4Mjg0MH0.dMVCjQXyqan0CjbKXjDzOx6LhJqaiCOa1EX_GfaVidk'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)