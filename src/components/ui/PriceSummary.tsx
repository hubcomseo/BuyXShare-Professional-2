import React from 'react';
import { Text, LabelText, PriceText, CaptionText } from './Typography';
import { formatMoney } from '../../utils/money';
import { cn } from '../../lib/utils';
import { useTranslation } from '../../lib/i18n';

interface PriceSummaryProps {
  subtotal: number;
  shipping: number;
  discount?: number;
  total: number;
  className?: string;
  variant?: 'default' | 'card';
}

export const PriceSummary: React.FC<PriceSummaryProps> = ({
  subtotal,
  shipping,
  discount = 0,
  total,
  className,
  variant = 'card'
}) => {
  const { t } = useTranslation();

  const content = (
    <div className="space-y-4">
      <div className="space-y-2.5">
        <div className="flex justify-between items-center">
          <LabelText weight={900} className="uppercase italic tracking-tight">{t('checkout_subtotal')}</LabelText>
          <Text weight={800} className="font-mono text-text-primary text-[13px]">{formatMoney(subtotal)}</Text>
        </div>
        
        <div className="flex justify-between items-center">
          <LabelText weight={900} className="uppercase italic tracking-tight">{t('checkout_shipping_fee')}</LabelText>
          <Text weight={800} className={cn("font-mono text-[13px]", shipping === 0 ? "text-customer-primary" : "text-text-primary")}>
            {shipping === 0 ? t('checkout_free') : `+${formatMoney(shipping)}`}
          </Text>
        </div>
 
        {discount > 0 && (
          <div className="flex justify-between items-center">
            <LabelText weight={900} className="uppercase italic tracking-tight">{t('checkout_discount')}</LabelText>
            <Text weight={800} className="font-mono text-success text-[13px]">-{formatMoney(discount)}</Text>
          </div>
        )}
      </div>
 
      <div className="pt-4 border-t border-border-dashed border-border-subtle flex justify-between items-center">
        <Text weight={900} className="text-text-primary uppercase italic tracking-tight text-sm font-black">{t('checkout_total')}</Text>
        <div className="flex flex-col items-end">
          <PriceText size="lg" className="text-customer-primary">
            {formatMoney(total)}
          </PriceText>
          <CaptionText weight={800} className="text-[9px] text-text-disabled uppercase tracking-widest mt-1 italic">VAT Included</CaptionText>
        </div>
      </div>
    </div>
  );

  if (variant === 'card') {
    return (
      <div className={cn("bg-white rounded-[2rem] p-6 shadow-sm border border-border-subtle", className)}>
        {content}
      </div>
    );
  }

  return (
    <div className={className}>
      {content}
    </div>
  );
};
