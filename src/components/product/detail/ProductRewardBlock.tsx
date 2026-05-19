import React from 'react';
import { Ticket, Gem, ArrowUpRight } from 'lucide-react';
import { PromoTitle, Eyebrow, BodyText, SectionAccent, CaptionText } from '../../ui/Typography';
import { cn } from '../../../lib/utils';
import { useTranslation } from '../../../lib/i18n';

export const ProductRewardBlock = ({ className }: { className?: string }) => {
  const { t } = useTranslation();
  
  return (
    <div className={cn("space-y-3", className)}>
      <div className="bg-reward-soft/30 p-4 pl-5 rounded-[1.5rem] border border-reward-primary/10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-reward-primary/10 rounded-full blur-3xl -mr-12 -mt-12"></div>
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 bg-reward-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-reward-primary/20 shrink-0">
            <Ticket size={24} strokeWidth={2.5} />
          </div>
          
          <div className="flex-1 min-w-0 pr-2">
            <SectionAccent className="text-reward-primary m-0 leading-none mb-1">{t('product_rare_ticket')}</SectionAccent>
            <CaptionText className="text-text-secondary leading-tight line-clamp-1">
              Cơ hội trúng thưởng độc quyền cho chủ sở hữu.
            </CaptionText>
          </div>
        </div>
      </div>
    </div>
  );
};
