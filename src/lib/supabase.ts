import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Debug logging to help identify the issue
console.log('Supabase Environment Check:', {
  url: supabaseUrl ? 'Set' : 'Missing',
  key: supabaseAnonKey ? 'Set' : 'Missing',
  allEnvVars: Object.keys(import.meta.env)
});

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase environment variables are missing. Please ensure your Supabase integration is properly connected.');
  console.error('Expected variables: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY');
  
  // Provide a helpful error message for the user
  throw new Error(`
    Supabase configuration is incomplete. 
    Missing: ${!supabaseUrl ? 'VITE_SUPABASE_URL ' : ''}${!supabaseAnonKey ? 'VITE_SUPABASE_ANON_KEY' : ''}
    
    Please ensure your Supabase integration is properly connected:
    1. Click the green Supabase button in the top right
    2. Complete the connection process
    3. Refresh your browser
  `);
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);