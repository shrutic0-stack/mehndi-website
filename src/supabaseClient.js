import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://rxrkjoeznzaskmqcgcsx.supabase.co"

const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ4cmtqb2V6bnphc2ttcWNnY3N4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4OTQ4MjMsImV4cCI6MjA5NTQ3MDgyM30.xWdYkk6tXWjT_tmkJq1ss60gKJ4m1SrIdVgW0-5YkU4"

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
)