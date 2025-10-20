import React from 'react';
import { cn } from '@/lib/supabase/utils';

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => {
  return (
    <label
      ref={ref}
      className={cn("block text-sm font-medium text-gray-300 mb-1", className)}
      {...props}
    />
  );
});
Label.displayName = 'Label';