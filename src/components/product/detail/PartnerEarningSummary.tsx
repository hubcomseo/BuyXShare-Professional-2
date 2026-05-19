import React from 'react';
import { Megaphone, TrendingUp } from 'lucide-react';
import { PromoTitle, Eyebrow, CaptionText } from '../../ui/Typography';
import { Badge } from '../../ui/Badge';
import { formatMoney } from '../../../utils/money';
import { cn } from '../../../lib/utils';
import { useTranslation } from '../../../lib/i18n';

interface PartnerEarningSummaryProps {
  price: number;
  commissionRate: number;
  className?: string;
}

export const PartnerEarningSummary = ({ price, commissionRate, className }: PartnerEarningSummaryProps) => {
  const { t } = useTranslation();
  const earning = (price * commissionRate) / 100;

  return (
    <div className={cn(
      "bg-partner-primary p-7 rounded-[2rem] text-white relative overflow-hidden group shadow-xl shadow-partner-primary/20",
      className
    )}>
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-[80px] -ml-24 -mb-24"></div>
      
      <div className="flex flex-col gap-6 relative z-10">
        <div className="flex justify-between items-start">
          <div className="space-y-1.5">
            <Badge variant="partner" size="xs" className="bg-white/20 text-white border-white/20 backdrop-blur-md px-3 italic tracking-widest uppercase">
              Pro Partner Access
            </Badge>
            <PromoTitle color="white" className="italic tracking-tighter leading-none pt-1">
              {t('product_partner_earnings')}
            </PromoTitle>
          </div>
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 text-white">
            <TrendingUp size={20} strokeWidth={2.5} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 py-5 border-y border-white/10">
          <div className="space-y-1">
            <Eyebrow color="white" weight={700} className="text-white/60 uppercase tracking-widest">Commission</Eyebrow>
            <PromoTitle color="white" className="text-3xl">{commissionRate}%</PromoTitle>
          </div>
          <div className="space-y-1 text-right">
            <Eyebrow color="white" weight={700} className="text-white/60 uppercase tracking-widest">Est. Earning</Eyebrow>
            <PromoTitle color="white" className="text-2xl">
              {formatMoney(earning)}
            </PromoTitle>
          </div>
        </div>

        <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Megaphone size={22} strokeWidth={2} className="text-white" />
           </div>
           <CaptionText weight={500} className="text-white/60 leading-tight">
              Chia sẻ và nhận hoa hồng ngay khi có đơn hàng thành công từ link của bạn.
           </CaptionText>
        </div>
      </div>
    </div>
  );
};
