import React from 'react';
import { cn } from '@/lib/supabase/utils';

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "block w-full bg-gray-800/50 border border-gray-700 rounded-xl py-3 px-4",
        "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
        "text-white placeholder:text-gray-500",
        "transition-all duration-300",
        className
      )}
      {...props}
    />
  );
});
Input.displayName = 'Input';