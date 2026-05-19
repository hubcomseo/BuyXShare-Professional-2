import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'default' | 'flat' | 'glossy' | 'outline' | 'dashed';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  onClick,
  variant = 'default',
  padding = 'none'
}) => {
  const paddings = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-6',
    xl: 'p-8'
  };

  const variants = {
    default: 'bg-surface border-border-subtle/60 shadow-[0_4px_12px_rgba(0,0,0,0.03)]',
    flat: 'bg-bg-soft/50 border-transparent shadow-none',
    glossy: 'bg-white/80 backdrop-blur-xl border-white/40 shadow-xl',
    outline: 'bg-transparent border-border-subtle shadow-none',
    dashed: 'bg-transparent border-dashed border-border-subtle shadow-none'
  };

  return (
    <div 
      onClick={onClick}
      className={cn(
        "rounded-2xl border transition-all duration-300",
        variants[variant],
        paddings[padding],
        onClick && "active:scale-[0.98] cursor-pointer hover:shadow-lg",
        className
      )}
    >
      {children}
    </div>
  );
};
