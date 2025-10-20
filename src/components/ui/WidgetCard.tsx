import React from 'react';
import { GlassCard } from './GlassCard';
import { Cog6ToothIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface WidgetCardProps {
  title: string;
  icon: React.ReactNode;
  onConfigure: () => void;
  onRemove: () => void;
  footerActions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const WidgetCard = ({
  title,
  icon,
  onConfigure,
  onRemove,
  footerActions,
  children,
  className = ''
}: WidgetCardProps) => {
  return (
    <GlassCard
      title={title}
      icon={icon}
      onConfigure={onConfigure}
      onRemove={onRemove}
      footerActions={footerActions}
      className={`h-full flex flex-col ${className}`}
      hoverEffect={true}
    >
      {children}
    </GlassCard>
  );
};