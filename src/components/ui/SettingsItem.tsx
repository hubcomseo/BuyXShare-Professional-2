import React from 'react';
import { ChevronRight, LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Text, LabelText, BodyText } from './Typography';

interface SettingsItemProps {
  label: string;
  value?: string;
  icon: LucideIcon;
  onClick?: () => void;
  rightSlot?: React.ReactNode;
  editable?: boolean;
  onChange?: (val: string) => void;
  className?: string;
  variant?: 'default' | 'card';
}

export const SettingsItem: React.FC<SettingsItemProps> = ({
  label,
  value,
  icon: Icon,
  onClick,
  rightSlot,
  editable,
  onChange,
  className,
  variant = 'card'
}) => {
  const content = (
    <>
      <div className={cn(
        "flex items-center justify-center rounded-2xl bg-primary/10 text-primary shrink-0 transition-transform group-hover:scale-110",
        variant === 'card' ? "w-12 h-12" : "w-10 h-10"
      )}>
        <Icon size={variant === 'card' ? 20 : 18} />
      </div>
      
      <div className="flex-1 space-y-1 min-w-0 text-left">
        <LabelText uppercase weight={600} className="tracking-widest opacity-60 text-[10px]">
          {label}
        </LabelText>
        
        {editable ? (
          <input 
            className="w-full bg-slate-50 border border-border-subtle rounded-xl px-3 py-1.5 outline-none focus:border-primary text-text-primary font-medium text-sm"
            defaultValue={value}
            onChange={(e) => onChange?.(e.target.value)}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <BodyText size="md" weight={500} color="dark" className="truncate">
            {value}
          </BodyText>
        )}
      </div>

      {rightSlot || (onClick && !editable && (
        <div className="text-text-disabled/40 group-hover:text-text-primary transition-colors group-hover:translate-x-0.5 transition-transform">
          <ChevronRight size={20} />
        </div>
      ))}
    </>
  );

  const containerClasses = cn(
    "flex items-center gap-4 transition-all group",
    variant === 'card' 
      ? "bg-surface rounded-3xl p-5 border border-border-subtle hover:border-primary/30 shadow-sm" 
      : "px-5 py-4 hover:bg-bg-soft/50",
    className
  );

  if (onClick && !editable) {
    return (
      <div 
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        className={cn(containerClasses, "w-full cursor-pointer")}
      >
        {content}
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      {content}
    </div>
  );
};
