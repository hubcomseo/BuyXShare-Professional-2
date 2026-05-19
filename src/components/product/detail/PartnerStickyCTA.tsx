import React from 'react';
import { Share2, CheckCircle2 } from 'lucide-react';
import { Button } from '../../ui/Button';
import { StickyProductCTA } from './StickyProductCTA';
import { PromoTitle, CaptionText } from '../../ui/Typography';
import { formatMoney } from '../../../utils/money';
import { useTranslation } from '../../../lib/i18n';

interface PartnerStickyCTAProps {
  price: number;
  slug: string;
  partnerId?: string;
  onShare: () => void;
  isCopied?: boolean;
  isStatic?: boolean;
}

export const PartnerStickyCTA = ({ price, slug, partnerId, onShare, isCopied, isStatic }: PartnerStickyCTAProps) => {
  const { t } = useTranslation();
  
  return (
    <StickyProductCTA isStatic={isStatic}>
      <div className="flex-1 min-w-0">
        <CaptionText color="disabled" weight={800} className="uppercase tracking-widest text-[9px]">Giá bán khách</CaptionText>
        <PromoTitle className="text-lg leading-none">{formatMoney(price)}</PromoTitle>
      </div>
      
      <Button 
        className="flex-[1.5] h-12 shadow-lg shadow-partner-primary/20 font-black italic tracking-tighter"
        onClick={onShare}
        variant={isCopied ? "soft-partner" : "primary"}
        leftIcon={isCopied ? <CheckCircle2 size={24} /> : <Share2 size={24} strokeWidth={2.5} />}
      >
        {isCopied ? 'ĐÃ SAO CHÉP' : 'CHIA SẺ NGAY'}
      </Button>
    </StickyProductCTA>
  );
};
