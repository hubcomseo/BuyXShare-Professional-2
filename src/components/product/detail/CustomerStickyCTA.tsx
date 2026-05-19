import React from 'react';
import { Zap } from 'lucide-react';
import { Button } from '../../ui/Button';
import { StickyProductCTA } from './StickyProductCTA';
import { PromoTitle, CaptionText } from '../../ui/Typography';
import { ProductQuantitySelector } from './ProductQuantitySelector';
import { formatMoney } from '../../../utils/money';
import { useTranslation } from '../../../lib/i18n';

interface CustomerStickyCTAProps {
  price: number;
  quantity: number;
  onBuy: () => void;
  isStatic?: boolean;
}

export const CustomerStickyCTA = ({ price, quantity, onBuy, isStatic }: CustomerStickyCTAProps) => {
  const { t } = useTranslation();
  
  return (
    <StickyProductCTA isStatic={isStatic}>
      <div className="flex-1 min-w-0">
        <CaptionText color="disabled" weight={700} className="uppercase tracking-widest text-[10px]">Tạm tính</CaptionText>
        <PromoTitle className="text-[19px] font-bold text-text-primary leading-tight mt-0.5">{formatMoney(price * quantity)}</PromoTitle>
      </div>
      
      <Button 
        className="flex-[1.4] h-[52px] rounded-xl shadow-lg shadow-green-500/10 font-bold text-[14px]"
        onClick={onBuy}
        variant="buy"
        leftIcon={<Zap size={24} fill="currentColor" />}
      >
        MUA NGAY
      </Button>
    </StickyProductCTA>
  );
};
