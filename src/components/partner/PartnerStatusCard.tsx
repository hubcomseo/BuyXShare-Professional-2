import React from 'react';
import { formatMoney } from '../../utils/money';
import { Wallet, Clock, CheckCircle2 } from 'lucide-react';
import { CaptionText, MetricText, CardTitle, Text } from '../ui/Typography';

interface PartnerStatusCardProps {
  confirmed: number;
  pending: number;
  paid: number;
}

export const PartnerStatusCard = ({ confirmed, pending, paid }: PartnerStatusCardProps) => {
  return (
    <div className="relative group">
      {/* Outer Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-partner-primary/20 via-partner-strong/10 to-transparent rounded-[2rem] blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-1000"></div>
      
      <div className="relative bg-white rounded-3xl p-6 overflow-hidden border border-partner-primary/10 shadow-xl shadow-partner-primary/5">
        {/* Decorative Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
        
        {/* Background Gradient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-partner-primary/5 rounded-full blur-[80px] -mr-20 -mt-20"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-8">
             <div className="space-y-1">
               <div className="flex items-center gap-2 mb-1">
                 <div className="w-1.5 h-1.5 rounded-full bg-partner-primary animate-pulse" />
                 <CaptionText weight={800} className="text-partner-primary uppercase tracking-[0.14em] text-[10px] italic">Available Earnings</CaptionText>
               </div>
               <MetricText color="dark" className="text-4xl">
                 {formatMoney(confirmed)}
               </MetricText>
             </div>
             <div className="w-14 h-14 bg-partner-soft text-partner-primary rounded-2xl border border-partner-primary/10 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
               <Wallet size={28} strokeWidth={2} />
             </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-border-subtle/50">
            <div className="space-y-1">
               <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-warning/60" />
                  <CaptionText weight={700} className="uppercase tracking-widest text-[9px] text-text-disabled italic">Pending Approval</CaptionText>
               </div>
               <Text variant="price" color="dark" weight={900}>{formatMoney(pending)}</Text>
            </div>
            <div className="space-y-1">
               <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-partner-primary/60" />
                  <CaptionText weight={700} className="uppercase tracking-widest text-[9px] text-text-disabled italic">Total Paid</CaptionText>
               </div>
               <Text variant="price" color="dark" weight={900}>{formatMoney(paid)}</Text>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
