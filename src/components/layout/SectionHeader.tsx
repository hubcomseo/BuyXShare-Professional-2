import React from 'react';
import { cn } from '../../lib/utils';
import { SectionTitle, SectionSubtitle, SectionAction } from '../ui/Typography';
import { ChevronRight, LucideIcon } from 'lucide-react';
import { Button } from '../ui';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  icon?: LucideIcon;
  iconColor?: string;
  iconPosition?: 'left' | 'right';
  withBar?: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  title, 
  subtitle,
  description, 
  icon: Icon,
  iconColor = 'text-primary',
  iconPosition = 'left',
  withBar = false,
  action, 
  className
}) => {
  const displaySubtitle = subtitle || description;

  const barBgColor = iconColor.startsWith('text-[') 
    ? iconColor.replace('text-[', 'bg-[') 
    : (iconColor === 'text-primary' ? 'bg-primary' : iconColor.replace('text-', 'bg-'));

  return (
    <div className={cn("flex flex-row items-center justify-between py-1 mb-1 md:py-1.5 md:mb-1.5", className)}>
      <div className="flex flex-row items-center flex-1 min-w-0 gap-3">
        {withBar && (
          <div className={cn("w-1 h-6 rounded-full shrink-0", barBgColor)} />
        )}
        
        <div className="flex flex-col flex-1 min-w-0">
          <SectionTitle 
            size="sm" 
            className="flex items-center gap-2 m-0 uppercase italic"
          >
            {Icon && iconPosition === 'left' && <Icon size={20} className={cn(iconColor)} strokeWidth={2} />}
            {title}
            {Icon && iconPosition === 'right' && <Icon size={20} className={cn("-mt-0.5 ml-auto", iconColor)} strokeWidth={2} />}
          </SectionTitle>
          {displaySubtitle && (
            <SectionSubtitle>
              {displaySubtitle}
            </SectionSubtitle>
          )}
        </div>
      </div>
      
      {action && (
        <Button 
          variant="ghost" 
          size="xs" 
          onClick={action.onClick}
          rightIcon={<ChevronRight size={20} strokeWidth={2} className="opacity-40" />}
          className="text-primary hover:bg-transparent pr-0 -mr-1 shrink-0 h-8"
        >
          <SectionAction>
            {action.label}
          </SectionAction>
        </Button>
      )}
    </div>
  );
};
