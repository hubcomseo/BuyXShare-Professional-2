import React from 'react';
import { cn } from '../../lib/utils';

export type BadgeSize = 'xxs' | 'xs' | 'sm' | 'md';
export type BadgeVariant = 
  | 'neutral' 
  | 'customer' 
  | 'partner' 
  | 'success' 
  | 'warning' 
  | 'error' 
  | 'info' 
  | 'reward' 
  | 'sale'
  | 'commission'
  | 'outline'
  | 'primary'
  | 'ghost';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: React.ReactNode;
  uppercase?: boolean;
  className?: string;
}

const sizeStyles: Record<BadgeSize, string> = {
  xxs: 'h-[18px] px-1.5 text-[8.5px] font-semibold leading-none',
  xs: 'h-[20px] px-2 text-[9.5px] font-semibold leading-none',
  sm: 'h-[24px] px-2.5 text-[10.5px] font-semibold leading-none',
  md: 'h-[28px] px-3 text-[11.5px] font-semibold leading-none',
};

const iconSizes: Record<BadgeSize, number> = {
  xxs: 12,
  xs: 13,
  sm: 14,
  md: 16,
};

const variantStyles: Record<BadgeVariant, string> = {
  neutral: 'bg-bg-soft text-text-muted',
  customer: 'bg-customer-soft text-customer-text',
  partner: 'bg-partner-soft text-partner-text',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  error: 'bg-error-soft text-error',
  info: 'bg-info-soft text-info',
  reward: 'bg-reward-soft text-reward-text',
  sale: 'bg-sale-soft text-sale-text',
  commission: 'bg-partner-soft text-partner-text',
  primary: 'bg-primary-soft text-primary',
  outline: 'border border-border-subtle text-text-muted bg-transparent',
  ghost: 'bg-transparent text-text-muted',
};

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'neutral', 
  size = 'sm', 
  icon,
  uppercase = false,
  className 
}) => {
  return (
    <span className={cn(
      'inline-flex items-center justify-center rounded-full font-semibold transition-all whitespace-nowrap',
      sizeStyles[size],
      variantStyles[variant],
      uppercase && 'uppercase tracking-[0.05em]',
      className
    )}>
      {icon && (
        <span className="mr-1.5 flex items-center justify-center">
          {React.cloneElement(icon as React.ReactElement<any>, { 
            size: iconSizes[size],
            strokeWidth: 2,
            className: cn((icon as React.ReactElement<any>).props.className)
          })}
        </span>
      )}
      {children}
    </span>
  );
};
