import React from 'react';
import { CreditCard, Wallet, Ticket, BarChart3 } from 'lucide-react';
import { Text, CaptionText } from '../ui/Typography';
import { MetricCard } from '../ui/MetricCard';
import { cn } from '../../lib/utils';
import { formatMoney } from '../../utils/money';

interface ProfileDashboardProps {
  appMode: 'customer' | 'partner';
  t: (key: string) => string;
}

export const ProfileDashboard: React.FC<ProfileDashboardProps> = ({ appMode, t }) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Tier Card - Keeping it custom as it's a unique "Hero" card for the profile */}
      <div className={cn(
        "col-span-2 rounded-[2.5rem] p-6 relative overflow-hidden border border-white/20 shadow-xl",
        appMode === 'customer' 
          ? 'bg-gradient-to-br from-customer-primary to-customer-strong' 
          : 'bg-gradient-to-br from-partner-primary to-partner-strong'
      )}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/5 rounded-full blur-xl -ml-5 -mb-5" />
        
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <CaptionText weight={800} className="text-white text-[10px] tracking-widest uppercase font-heading">
                 {appMode === 'customer' ? t('profile_platinum_member') : t('profile_elite_partner')}
              </CaptionText>
            </div>
            <div className="text-right">
               <CaptionText className="text-white/60 text-[9px] uppercase tracking-tighter font-bold">{t('profile_voucher_expiring')}</CaptionText>
               <Text weight={800} className="text-white text-xs font-heading">{t('profile_expiring_days')}</Text>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <Text variant="h1" weight={900} className="text-white tracking-tight italic uppercase block leading-none mb-1 font-heading">
                 {appMode === 'customer' ? t('profile_status_premium') : t('profile_status_elite')}
              </Text>
              <div className="flex items-center gap-2">
                 <div className="h-1.5 w-24 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full w-2/3 bg-white rounded-full" />
                 </div>
                 <CaptionText className="text-white/60 text-[10px] font-bold">{t('profile_progress')}</CaptionText>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-2.5 px-4 flex items-center gap-2 shadow-lg shadow-black/10">
               <CreditCard size={20} strokeWidth={2} className={appMode === 'customer' ? 'text-customer-primary' : 'text-partner-primary'} />
               <Text weight={900} className="text-text-primary text-xs font-mono italic">DX-843519</Text>
            </div>
          </div>
        </div>
      </div>

      {/* Balance Card using MetricCard */}
      <MetricCard 
        label={t('profile_balance_label')}
        value={formatMoney(12450000)}
        icon={Wallet}
        onClick={() => {}}
      />

      {/* Stats Card using MetricCard */}
      <MetricCard 
        label={appMode === 'customer' ? t('profile_vouchers') : t('profile_clicks_label')}
        value={appMode === 'customer' ? '2,458' : '1,240'}
        icon={appMode === 'customer' ? Ticket : BarChart3}
        onClick={() => {}}
      />
    </div>
  );
};
