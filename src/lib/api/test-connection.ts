import { createClient } from '@/lib/supabase/client';

export const testConnection = async () => {
  try {
    const supabase = createClient();
    
    // Test a simple query
    const { data, error } = await supabase
      .from('user_widgets')
      .select('count')
      .limit(1);

    if (error) {
      console.error('Database connection test failed:', error);
      return false;
    }

    console.log('Database connection test passed:', data);
    return true;
  } catch (error) {
    console.error('Database connection test error:', error);
    return false;
  }
};