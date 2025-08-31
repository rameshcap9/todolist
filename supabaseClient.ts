// This assumes the Supabase client has been loaded from a CDN
// and is available on the window object.
declare global {
  interface Window {
    supabase: {
      createClient: (url: string, key: string) => any;
    };
  }
}

const { createClient } = window.supabase;

// --- IMPORTANT ---
// Replace these placeholders with your actual Supabase project URL and anon key.
// You can find these in your Supabase project's settings under "API".
const supabaseUrl = 'https://cbmnhrfpibeimwfkwjrz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNibW5ocmZwaWJlaW13Zmt3anJ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1NzU0OTYsImV4cCI6MjA3MjE1MTQ5Nn0.7HrRN4gyQmZhYDlTTtCZQJ2GtKC84U2FQwU0lspub90';

export const supabase = createClient(supabaseUrl, supabaseKey);
