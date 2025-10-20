import { createServerClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET() {
  const cookieStore = cookies();
  const supabase = createServerClient();
  
  const { data: { session } } = await supabase.auth.getSession();
  
  return NextResponse.json({ 
    authenticated: !!session,
    user: session?.user 
  });
}