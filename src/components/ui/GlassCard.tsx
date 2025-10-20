import React from 'react';
import { Cog6ToothIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  title?: string;
  icon?: React.ReactNode;
  onConfigure?: () => void;
  onRemove?: () => void;
  footerActions?: React.ReactNode;
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ 
    className, 
    hoverEffect = true, 
    title, 
    icon,
    onConfigure,
    onRemove,
    footerActions,
    children, 
    ...props 
  }, ref) => (
    <div
      ref={ref}
      className={`
        flex flex-col rounded-[20px] bg-white/5 backdrop-blur-lg
        border border-white/10 transition-all duration-400 overflow-hidden
        ${hoverEffect ? 'hover:shadow-xl hover:border-white/20' : ''}
        ${className || ''}
      `}
      {...props}
    >
      {}
      {(title || icon) && (
        <header className="flex items-center justify-between p-3 border-b border-white/20">
          <div className="flex items-center gap-2 text-white/90">
            {icon}
            <h3 className="font-semibold">{title}</h3>
          </div>
          <div className="flex gap-1">
            {onConfigure && (
              <button 
                onClick={onConfigure} 
                className="p-1 text-white/60 hover:text-white/90 transition-colors"
              >
                <Cog6ToothIcon className="w-5 h-5" />
              </button>
            )}
            {onRemove && (
              <button 
                onClick={onRemove} 
                className="p-1 text-white/60 hover:text-white/90 transition-colors"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            )}
          </div>
        </header>
      )}
      
      {}
      <div className="flex-grow p-3 overflow-auto">
        {children}
      </div>
      
      {}
      {footerActions && (
        <footer className="p-2 border-t border-white/20 flex justify-end">
          {footerActions}
        </footer>
      )}
    </div>
  )
);

GlassCard.displayName = "GlassCard";

export { GlassCard };