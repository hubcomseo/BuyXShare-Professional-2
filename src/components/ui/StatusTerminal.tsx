import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Zap } from 'lucide-react';
import { Card } from './Card';
import { Text, LabelText, CaptionText, SectionTitle, CardTitle } from './Typography';
import { Badge } from './Badge';
import { cn } from '../../lib/utils';

interface StatusTerminalProps {
  title: string;
  subtitle: string;
  badgeLabel?: string;
  stats: {
    label: string;
    value: string;
    icon?: React.ReactNode;
    type?: 'default' | 'highlight';
  }[];
  className?: string;
}

export const StatusTerminal: React.FC<StatusTerminalProps> = ({
  title,
  subtitle,
  badgeLabel,
  stats,
  className
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("group", className)}
    >
      <div className="bg-text-primary p-5 rounded-3xl relative overflow-hidden border border-white/5 shadow-2xl">
        {/* Technical Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02] pointer-events-none" 
          style={{backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '16px 16px'}} 
        />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-partner-primary/10 rounded-2xl flex items-center justify-center border border-partner-primary/20">
                <TrendingUp size={20} className="text-partner-primary animate-pulse" strokeWidth={2.5} />
              </div>
              <div>
                 <CaptionText color="white" weight={900} className="uppercase tracking-[0.1em] text-[9px] opacity-40 leading-none mb-1.5 block italic">
                   {subtitle}
                 </CaptionText>
                 <CardTitle size="sm" color="white" className="leading-none m-0">
                   {title}
                 </CardTitle>
              </div>
            </div>
            {badgeLabel && (
              <Badge variant="partner" size="xs" className="px-2 py-0.5 bg-partner-primary text-white border-0 font-black tracking-widest text-[8px] h-6 rounded-lg">
                  {badgeLabel}
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
             {stats.map((stat, i) => (
                <div 
                  key={i}
                  className={cn(
                    "p-3 rounded-2xl border backdrop-blur-sm transition-colors",
                    stat.type === 'highlight' 
                      ? "bg-partner-primary/[0.03] border-partner-primary/10 group-hover:bg-partner-primary/[0.07]" 
                      : "bg-white/[0.03] border-white/5 group-hover:bg-white/[0.05]"
                  )}
                >
                  <CaptionText 
                    weight={800} 
                    className={cn(
                      "uppercase tracking-widest mb-1.5 leading-none text-[8px] font-heading",
                      stat.type === 'highlight' ? "text-partner-primary/60" : "text-white/40"
                    )}
                  >
                    {stat.label}
                  </CaptionText>
                  <div className="flex items-center gap-1.5">
                     {stat.icon}
                     <Text 
                        weight={900} 
                        className={cn(
                          "tracking-tighter font-mono italic leading-none text-[13px]",
                          stat.type === 'highlight' ? "text-partner-primary" : "text-white"
                        )}
                      >
                        {stat.value}
                      </Text>
                  </div>
                </div>
             ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
