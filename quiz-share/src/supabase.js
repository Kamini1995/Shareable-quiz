import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zhwdytjqryugiwxitgrt.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpod2R5dGpxcnl1Z2l3eGl0Z3J0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYwNTEzODIsImV4cCI6MjA4MTYyNzM4Mn0.sSiTdijz8pa3zrI18vGzrhCCaXQYHDihSMpGWYhQn84";

export const supabase = createClient(supabaseUrl, supabaseKey);