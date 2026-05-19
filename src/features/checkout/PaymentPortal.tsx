import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { 
  QrCode, 
  Copy, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Info,
  Download,
  Smartphone
} from 'lucide-react';
import { orderService } from '../../services/order.service';
import { formatMoney } from '../../utils/money';
import { Text, Heading, BodyText, CaptionText, PriceText } from '../../components/ui/Typography';
import { Card } from '../../components/ui/Card';
import { Button, IconButton } from '../../components/ui';
import { ErrorState } from '../../components/feedback';
import { useToast } from '../../components/toast';
import { cn } from '../../lib/utils';
import { useTranslation } from '../../lib/i18n';

interface PaymentPortalProps {
  order: any;
  product?: any;
  isLandingPage?: boolean;
}

export const PaymentPortal = ({ order, product, isLandingPage }: PaymentPortalProps) => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { t } = useTranslation();
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const simulateMutation = useMutation({
    mutationFn: () => orderService.simulatePayment(order.id),
    onSuccess: () => {
      showToast({
        title: t('payment_success_title'),
        message: t('payment_success_desc'),
        variant: 'success'
      });
      navigate(`/p/success/${order.id}`, { state: { orderId: order.id } });
    }
  });

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    showToast({
      title: field === 'account' ? t('payment_copy_account') : t('payment_copy_content'),
      type: 'copy',
      contentType: field === 'account' ? 'account' : 'content'
    });
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-sm mx-auto pt-2 pb-24">
      {/* Order Info Header */}
      <div className="text-center">
         <div className="inline-flex items-center gap-1.5 bg-bg-soft px-3 py-1 rounded-full border border-border-subtle/50">
            <CaptionText weight={700} className="text-text-disabled uppercase tracking-wider text-[10px]">
               {t('payment_order_id')}:
            </CaptionText>
            <Text weight={800} className="text-text-primary font-mono text-[11px]">{order.orderCode}</Text>
         </div>
      </div>

      {/* Main Payment Card */}
      <Card variant="glossy" padding="none" className="overflow-hidden border-border-subtle/50 shadow-2xl shadow-black/[0.03] rounded-[2.5rem]">
         {/* QR Code Section */}
         <div className="p-8 pb-6 flex flex-col items-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-customer-soft/20 rounded-full blur-[80px] -mr-24 -mt-24 group-hover:bg-customer-primary/10 transition-colors duration-1000"></div>
            
            <div className="relative mb-6 z-10">
               <div className="bg-white p-4 rounded-3xl shadow-sm border border-border-subtle/40 backdrop-blur-sm">
                  <QrCode size={220} className="text-slate-900" strokeWidth={1} />
               </div>
               
               {timeLeft === 0 && (
                 <div className="absolute inset-0 bg-white/95 backdrop-blur-md z-20 flex flex-col items-center justify-center rounded-3xl p-6 text-center space-y-4 border border-border-subtle">
                    <div className="w-14 h-14 bg-red-50 text-red-500 rounded-full flex items-center justify-center">
                       <Info size={28} strokeWidth={2} />
                    </div>
                    <Text weight={800} color="error" className="text-sm uppercase italic tracking-tight">{t('checkout_error_title')}</Text>
                    <Button size="sm" variant="outline" className="rounded-xl font-bold" onClick={() => setTimeLeft(600)}>{t('payment_keep_alive')}</Button>
                 </div>
               )}
            </div>

            <div className="text-center w-full space-y-5">
               <div className="flex flex-col items-center gap-1">
                  <CaptionText weight={800} className="text-text-disabled uppercase tracking-[0.25em] text-[9px] italic opacity-60">
                    {t('payment_amount_to_pay')}
                  </CaptionText>
                  <PriceText weight={900} size="lg" className="text-4xl italic tracking-tighter text-customer-primary">
                    {formatMoney(order.total)}
                  </PriceText>
               </div>
               
               <div className="flex items-center justify-center gap-2 bg-bg-soft/60 px-4 py-2 rounded-2xl border border-border-subtle/30 w-fit mx-auto backdrop-blur-md">
                  <div className={cn(
                     "w-2 h-2 rounded-full",
                     timeLeft > 60 ? 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]' : 'bg-red-500 animate-pulse'
                  )} />
                  <CaptionText weight={700} className="tracking-widest uppercase italic text-text-primary text-[10px]">
                     {t('payment_expires_in')} <span className="font-mono text-[12px] font-bold">{formatTime(timeLeft)}</span>
                  </CaptionText>
               </div>
            </div>
         </div>

         {/* Manual Transfer Information */}
         <div className="bg-bg-soft/40 px-8 py-8 space-y-5 border-t border-border-subtle/50">
            <div className="flex items-center justify-between">
               <CaptionText weight={700} className="text-text-disabled text-[9px] uppercase italic tracking-[0.15em]">{t('payment_bank')}</CaptionText>
               <div className="flex items-center gap-2">
                 <Text weight={800} className="text-[13px] uppercase italic tracking-tight">Vietcombank</Text>
                 <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center p-1 border border-border-subtle shadow-sm">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Logo_Vietcombank.svg/2560px-Logo_Vietcombank.svg.png" alt="VCB" className="w-full h-full object-contain grayscale" />
                 </div>
               </div>
            </div>

            <div className="h-px bg-border-subtle/40 w-full" />

            <div className="flex items-center justify-between">
               <CaptionText weight={700} className="text-text-disabled text-[9px] uppercase italic tracking-[0.15em]">{t('payment_account_holder')}</CaptionText>
               <Text weight={800} className="text-[13px] uppercase italic tracking-tight text-text-primary">BUYXSHARE MPTC</Text>
            </div>

            <div className="h-px bg-border-subtle/40 w-full" />

            <div className="flex items-center justify-between">
               <CaptionText weight={700} className="text-text-disabled text-[9px] uppercase italic tracking-[0.15em]">{t('payment_account_number')}</CaptionText>
               <div className="flex items-center gap-3">
                 <Text weight={900} className="font-mono text-base tracking-tighter text-customer-primary">1026458392</Text>
                 <IconButton 
                   onClick={() => handleCopy('1026458392', 'account')}
                   icon={copiedField === 'account' ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                   size="icon-sm"
                   variant={copiedField === 'account' ? 'customer' : 'secondary'}
                   className={cn(
                      "rounded-xl",
                      copiedField === 'account' ? "bg-customer-primary text-white" : "hover:text-customer-primary"
                   )}
                   label="Copy Account"
                 />
               </div>
            </div>

            <div className="h-px bg-border-subtle/40 w-full" />

            <div className="flex items-center justify-between">
               <CaptionText weight={700} className="text-text-disabled text-[9px] uppercase italic tracking-[0.15em]">{t('payment_content')}</CaptionText>
               <div className="flex items-center gap-3">
                 <Text weight={900} className="font-mono text-base tracking-tighter text-customer-primary uppercase">{order.orderCode}</Text>
                 <IconButton 
                   onClick={() => handleCopy(order.orderCode, 'content')}
                   icon={copiedField === 'content' ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                   size="icon-sm"
                   variant={copiedField === 'content' ? 'customer' : 'secondary'}
                   className={cn(
                      "rounded-xl",
                      copiedField === 'content' ? "bg-customer-primary text-white" : "hover:text-customer-primary"
                   )}
                   label="Copy Content"
                 />
               </div>
            </div>
         </div>
      </Card>

      <div className="flex items-center justify-center gap-2 opacity-50 px-4">
         <ShieldCheck size={16} className="text-emerald-500" strokeWidth={2.5} />
         <CaptionText weight={700} className="italic uppercase tracking-widest text-[9px] text-text-muted">
           {t('payment_secure_notice')}
         </CaptionText>
      </div>

      <div className="px-1">
        <Button 
           onClick={() => simulateMutation.mutate()}
           loading={simulateMutation.isPending}
           variant="customer"
           size="xl"
           fullWidth
           className="h-16 rounded-2xl italic tracking-tighter uppercase shadow-xl shadow-customer-primary/20 text-[15px] font-black"
        >
           {simulateMutation.isPending ? t('payment_verifying') : t('payment_i_have_transferred')}
        </Button>
      </div>
    </div>
  );
};
