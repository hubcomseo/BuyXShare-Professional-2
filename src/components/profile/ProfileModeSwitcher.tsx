import React from 'react';
import { ShoppingBag, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface ProfileModeSwitcherProps {
  appMode: 'customer' | 'partner';
  setMode: (mode: 'customer' | 'partner') => void;
  t: (key: string) => string;
}

export const ProfileModeSwitcher: React.FC<ProfileModeSwitcherProps> = ({
  appMode,
  setMode,
  t
}) => {
  return (
    <div className="bg-bg-soft p-1 rounded-2xl flex items-center shadow-inner border border-white/50">
      <button
        onClick={() => setMode('customer')}
        className={cn(
          "flex-1 relative flex items-center justify-center gap-2 py-2.5 rounded-xl text-[12px] font-black uppercase tracking-wider transition-all z-10 font-heading",
          appMode === 'customer' ? "text-white" : "text-text-muted"
        )}
      >
        <ShoppingBag size={20} strokeWidth={2} />
        <span>{t('profile_customer_mode')}</span>
        {appMode === 'customer' && (
          <motion.div 
            layoutId="profile-mode-active"
            className="absolute inset-0 bg-customer-primary rounded-xl -z-10 shadow-lg shadow-customer-primary/20"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </button>
      
      <button
        onClick={() => setMode('partner')}
        className={cn(
          "flex-1 relative flex items-center justify-center gap-2 py-2.5 rounded-xl text-[12px] font-black uppercase tracking-wider transition-all z-10 font-heading",
          appMode === 'partner' ? "text-white" : "text-text-muted"
        )}
      >
        <Zap size={20} strokeWidth={2} />
        <span>{t('profile_business_mode')}</span>
        {appMode === 'partner' && (
          <motion.div 
            layoutId="profile-mode-active"
            className="absolute inset-0 bg-partner-primary rounded-xl -z-10 shadow-lg shadow-partner-primary/20"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </button>
    </div>
  );
};
