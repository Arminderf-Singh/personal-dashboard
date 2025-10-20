'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function AuthDebug() {
  const [authState, setAuthState] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setAuthState({
        hasSession: !!session,
        user: session?.user,
        accessToken: session?.access_token ? 'Yes' : 'No',
      });
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth state changed:', event, session);
        checkAuth();
      }
    );

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  return (
    <div style={{ 
      position: 'fixed', 
      bottom: 10, 
      right: 10, 
      background: 'rgba(0,0,0,0.8)', 
      color: 'white', 
      padding: 10, 
      fontSize: 12,
      zIndex: 1000 
    }}>
      <h4>Auth Debug</h4>
      <pre>{JSON.stringify(authState, null, 2)}</pre>
    </div>
  );
}