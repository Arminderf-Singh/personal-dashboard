'use server';

import { createClient } from '@/lib/supabase/client';
import { z } from 'zod';

const FormSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export async function login(prevState: any, formData: FormData) {
  try {
    const supabase = createClient();

    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    
    const validatedFields = FormSchema.safeParse({ email, password });

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: validatedFields.data.email,
      password: validatedFields.data.password,
    });

    if (error) {
      console.error('Supabase auth error:', error);
      return {
        error: error.message,
      };
    }

    // Return success - the client will handle redirect
    return { success: true };
  } catch (error: any) {
    console.error('Login error:', error);
    return {
      error: error.message || 'An error occurred during login',
    };
  }
}