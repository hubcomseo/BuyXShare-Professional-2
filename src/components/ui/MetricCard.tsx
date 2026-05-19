import React from 'react';
import { LucideIcon, ChevronRight } from 'lucide-react';
import { Card } from './Card';
import { useAppMode } from '../../hooks/useAppMode';
import { MetricText, CaptionText, Eyebrow } from './Typography';
import { cn } from '../../lib/utils';

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  subValue?: string;
  trend?: string;
  trendType?: 'positive' | 'negative' | 'neutral';
  onClick?: () => void;
  variant?: 'default' | 'flat' | 'glossy';
  className?: string;
  iconClassName?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({ 
  label, 
  value, 
  icon: Icon, 
  subValue,
  trend, 
  trendType = 'neutral',
  onClick,
  variant = 'default',
  className,
  iconClassName
}) => {
  const { isPartner } = useAppMode();
  
  const accentColor = isPartner ? 'text-partner-primary' : 'text-customer-primary';
  const accentBg = isPartner ? 'bg-partner-soft' : 'bg-customer-soft';

  return (
    <Card 
      onClick={onClick}
      variant={variant}
      padding="md"
      className={cn("flex flex-col justify-between group h-full", className)}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={cn(
          "w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300",
          "bg-bg-soft text-text-muted group-hover:scale-110",
          onClick && `group-hover:${accentBg} group-hover:${accentColor}`,
          iconClassName
        )}>
          <Icon size={22} strokeWidth={2.2} />
        </div>
        {onClick && (
          <ChevronRight size={20} strokeWidth={2} className="text-text-disabled group-hover:translate-x-1 transition-transform" />
        )}
      </div>

      <div>
        <Eyebrow className="mb-1 opacity-60">
          {label}
        </Eyebrow>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-baseline gap-2">
            <MetricText size="md" className="truncate">
              {value}
            </MetricText>
            {trend && (
              <CaptionText weight={900} className="text-[10px] italic" color={
                trendType === 'positive' ? 'success' : 
                trendType === 'negative' ? 'error' : 
                'muted'
              }>
                {trend}
              </CaptionText>
            )}
          </div>
          {subValue && (
            <CaptionText weight={700} className="text-[10px] italic leading-none opacity-40">
              {subValue}
            </CaptionText>
          )}
        </div>
      </div>
    </Card>
  );
};
