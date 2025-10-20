'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardGrid from '@/components/dashboard/DashboardGrid';
import WidgetSelector from '@/components/widgets/WidgetSelector';
import { createClient } from '@/lib/supabase/client';
import { getWidgets } from '@/lib/api/user';
import '@/styles/widgets.css';
import '@/styles/widget-selector.css';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [widgets, setWidgets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showWidgetSelector, setShowWidgetSelector] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        
        if (!user) {
          router.push('/login');
          return;
        }
        
        setUser(user);
        
        try {
          const userWidgets = await getWidgets(user.id);
          setWidgets(userWidgets);
          
          // Show widget selector if no widgets are configured
          if (!userWidgets || userWidgets.length === 0) {
            setShowWidgetSelector(true);
          }
        } catch (widgetError) {
          console.error('Error loading widgets:', widgetError);
        }
      } catch (error) {
        console.error('Unexpected error in dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_OUT') {
          router.push('/login');
        } else if (event === 'SIGNED_IN' && session?.user) {
          setUser(session.user);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [router, supabase.auth]);

  const handleWidgetSelectionComplete = async () => {
    // Refresh widgets after selection
    if (user) {
      const userWidgets = await getWidgets(user.id);
      setWidgets(userWidgets);
    }
    setShowWidgetSelector(false);
  };

  if (loading) {
    return (
      <div className="p-4 bg-gradient-to-br from-indigo-50 to-cyan-100 min-h-screen flex items-center justify-center">
        <div>Loading dashboard...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="p-4 bg-gradient-to-br from-indigo-50 to-cyan-100 min-h-screen">
      {showWidgetSelector ? (
        <WidgetSelector 
          userId={user.id} 
          onComplete={handleWidgetSelectionComplete} 
        />
      ) : (
        <>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Welcome to your Dashboard, {user.email}!</h1>
            <button 
              onClick={() => setShowWidgetSelector(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Customize Widgets
            </button>
          </div>
          
          {widgets.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg mb-4">No widgets configured yet.</p>
              <button 
                onClick={() => setShowWidgetSelector(true)}
                className="bg-blue-500 text-white px-6 py-2 rounded"
              >
                Select Widgets
              </button>
            </div>
          ) : (
            <DashboardGrid initialWidgets={widgets} userId={user.id} />
          )}
        </>
      )}
    </div>
  );
}