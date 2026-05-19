import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Settings, Bell, Shield, LogOut, 
  Wallet, HelpCircle, Share2,
  Ticket, MessageSquare, Package, History, BarChart3, Megaphone,
  CreditCard, MapPin, Heart, Gift, Layers, Globe
} from 'lucide-react';
import { Text, CaptionText } from '../../components/ui/Typography';
import { MobileLargeHeader } from '../../components/header';
import { useStore } from '../../store';
import { useAppMode } from '../../hooks/useAppMode';
import { Button } from '../../components/ui';
import { PageContainer } from '../../components/layout';
import { useTranslation } from '../../lib/i18n';

import { ProfileHeader } from '../../components/profile/ProfileHeader';
import { ProfileModeSwitcher } from '../../components/profile/ProfileModeSwitcher';
import { ProfileDashboard } from '../../components/profile/ProfileDashboard';
import { ProfileQuickActions } from '../../components/profile/ProfileQuickActions';
import { ProfileMenu } from '../../components/profile/ProfileMenu';

export const ProfileView = () => {
  const { user, setUser, language, setLanguage } = useStore();
  const { t } = useTranslation();
  const { mode: appMode, setMode } = useAppMode();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAvatarSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && user) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setUser({ ...user, avatar: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const primaryActions = appMode === 'customer' ? [
    { label: t('orders_title'), icon: History, path: '/app/orders', color: 'text-customer-primary bg-customer-soft border-customer-primary/10' },
    { label: t('profile_addresses'), icon: MapPin, path: '/app/profile/addresses', color: 'text-info bg-info/10 border-info/10' },
    { label: t('profile_vouchers'), icon: Ticket, path: '/app/rewards', color: 'text-reward-text bg-reward-soft border-reward-primary/10' },
  ] : [
    { label: t('profile_stats'), icon: BarChart3, path: '/app/partner/stats', color: 'text-partner-primary bg-partner-soft border-partner-primary/10' },
    { label: t('profile_commission'), icon: History, path: '/app/partner/commissions', color: 'text-customer-primary bg-customer-soft border-customer-primary/10' },
    { label: t('profile_wallet'), icon: Wallet, path: '/app/partner/payouts', color: 'text-reward-text bg-reward-soft border-reward-primary/10' },
  ];

  const menuSections = [
    {
      title: t('profile_orders_utils'),
      items: [
        { label: t('order_history'), icon: History, path: '/app/orders' },
        { label: t('profile_favorites'), icon: Heart, path: '/app/profile/favorites' },
        { label: t('profile_vouchers'), icon: Ticket, path: '/app/rewards' },
        { label: t('profile_collections'), icon: Layers, path: '/app/categories' },
      ]
    },
    {
      title: t('profile_account_security'),
      items: [
        { label: t('profile_personal_info'), icon: User, path: '/app/profile/info' },
        { label: t('profile_addresses'), icon: MapPin, path: '/app/profile/addresses' },
        { label: t('profile_payment_methods'), icon: CreditCard, path: '/app/profile/payment' },
        { label: t('profile_notifications'), icon: Bell, path: '/app/profile/notifications' },
        { label: t('profile_privacy'), icon: Shield, path: '/app/profile/privacy' },
      ]
    },
    ...(appMode === 'partner' ? [{
      title: t('profile_dx_ecosystem'),
      items: [
        { label: t('partner_dashboard'), icon: BarChart3, path: '/app/partner/stats' },
        { label: t('partner_products'), icon: Package, path: '/app/partner/marketplace' },
        { label: t('partner_campaigns'), icon: Megaphone, path: '/app/partner/campaigns' },
        { label: t('profile_payouts'), icon: Wallet, path: '/app/partner/payouts' },
      ]
    }] : []),
    {
      title: t('profile_support_more'),
      items: [
        { label: t('settings_title'), icon: Settings, path: '#' },
        { label: t('profile_language'), icon: Globe, isLanguage: true },
        { label: t('profile_help_center'), icon: HelpCircle, path: '/app/support/help' },
        { label: t('profile_invite'), icon: Share2, path: '/app/support/share' },
        { label: t('profile_contact'), icon: MessageSquare, path: '/app/support/contact' },
      ]
    }
  ];

  const handleLogout = () => {
    window.location.reload();
  };

  return (
    <PageContainer
      variant="mobile"
      headerVariant="large"
      withHeaderOffset
      withBottomTabs
      className="space-y-4 px-4 pt-0"
    >
      <MobileLargeHeader 
        title={t('profile_title')}
        isScrolled={isScrolled}
        showModeBadge={false}
      />

      <ProfileHeader 
        user={user}
        fileInputRef={fileInputRef}
        onAvatarClick={() => fileInputRef.current?.click()}
        onAvatarSelect={handleAvatarSelect}
        onQrClick={() => {}}
        t={t}
      />

      <ProfileModeSwitcher 
        appMode={appMode as 'customer' | 'partner'}
        setMode={setMode}
        t={t}
      />

      <ProfileDashboard 
        appMode={appMode as 'customer' | 'partner'}
        t={t}
      />

      <ProfileQuickActions 
        actions={primaryActions}
        onActionClick={(path) => path !== '#' && navigate(path)}
      />

      <ProfileMenu 
        sections={menuSections}
        language={language}
        onLanguageChange={setLanguage}
        onItemClick={(path) => path !== '#' && navigate(path)}
      />

      {/* Logout & Footer */}
      <div className="pt-6 space-y-8">
        <Button 
          onClick={handleLogout}
          variant="danger-soft"
          size="lg"
          fullWidth
          className="h-16 rounded-3xl shadow-sm border border-error-soft italic tracking-widest"
          leftIcon={<LogOut size={24} strokeWidth={2.5} />}
        >
          {t('profile_logout')}
        </Button>
        <div className="flex flex-col items-center gap-3 pb-12">
           <div className="flex items-center gap-2 grayscale opacity-40">
              <Package size={22} />
              <Text variant="body-md" weight={700} className="tracking-tight uppercase font-heading italic">DEXSPACE</Text>
           </div>
           <CaptionText weight={500} className="text-text-disabled tracking-[0.2em] uppercase opacity-60 italic">
             Version 1.2.0 • Build 2026.05.18
           </CaptionText>
        </div>
      </div>
    </PageContainer>
  );
};


