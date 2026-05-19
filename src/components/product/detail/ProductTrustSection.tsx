import React from 'react';
import { ShieldCheck, Zap, Truck, Award } from 'lucide-react';
import { CaptionText } from '../../ui/Typography';
import { cn } from '../../../lib/utils';
import { useTranslation } from '../../../lib/i18n';

export const ProductTrustSection = ({ className }: { className?: string }) => {
  const { t } = useTranslation();
  const items = [
    { icon: ShieldCheck, title: t('trust_authentic'), subtitle: t('trust_authentic_sub'), color: "text-customer-primary", bg: "bg-customer-soft" },
    { icon: Zap, title: t('trust_express'), subtitle: t('trust_express_sub'), color: "text-amber-600", bg: "bg-amber-50" },
    { icon: Truck, title: t('trust_free_ship'), subtitle: t('trust_free_ship_sub'), color: "text-customer-primary", bg: "bg-customer-soft" },
    { icon: Award, title: t('trust_warranty'), subtitle: t('trust_warranty_sub'), color: "text-reward-primary", bg: "bg-reward-soft" }
  ];

  return (
    <div className={cn("grid grid-cols-2 gap-3", className)}>
      {items.map((item, i) => (
        <div 
          key={i} 
          className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-border-subtle shadow-sm overflow-hidden"
        >
          <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-inner", item.bg, item.color)}>
            <item.icon size={22} strokeWidth={2} />
          </div>
          <div className="flex flex-col min-w-0">
            <CaptionText weight={700} className="text-text-primary text-[12px] leading-tight truncate">
              {item.title}
            </CaptionText>
            <CaptionText color="disabled" weight={600} className="text-[10px] truncate">
              {item.subtitle}
            </CaptionText>
          </div>
        </div>
      ))}
    </div>
  );
};
