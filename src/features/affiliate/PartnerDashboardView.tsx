import React, { useRef, useState } from 'react';
import { ProductCard } from '../../components/product/ProductCard';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { 
  Settings, 
  TrendingUp, 
  ArrowUpRight, 
  ShoppingCart, 
  Package, 
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  MousePointer2,
  Wallet,
  Copy,
  Share2,
  Megaphone,
  Zap,
  ShoppingBag,
  Briefcase,
  History,
  Target,
  Award,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';
import { Text, ScreenTitle, SectionTitle, CardTitle, BodyText, LabelText, CaptionText, PriceText, MetricText, Heading } from '../../components/ui/Typography';
import { useStore } from '../../store';
import { useAppMode } from '../../hooks/useAppMode';
import { affiliateService } from '../../services/affiliate.service';
import { productService } from '../../services/product.service';
import { MobileLargeHeader } from '../../components/header';
import { Badge } from '../../components/ui/Badge';
import { AffiliateLinkCard } from '../../components/partner/AffiliateLinkCard';
import { PartnerStatusCard } from '../../components/partner/PartnerStatusCard';
import { formatMoney } from '../../utils/money';
import { Button, IconButton, MetricCard } from '../../components/ui';
import { ProductOrderItem } from '../../components/product/ProductOrderItem';
import { cn } from '../../lib/utils';
import { PageContainer, Section, ContentGrid } from '../../components/layout';
import { ProductGrid } from '../../components/product/ProductGrid';
import { useToast } from '../../components/toast';
import { useScroll } from '../../hooks/useScroll';

import { useTranslation } from '../../lib/i18n';

export const PartnerDashboardView = () => {
  const { user } = useStore();
  const { mode: appMode, setMode: setAppMode } = useAppMode();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { t, language } = useTranslation();
  const isScrolled = useScroll(20);
  
  const { data: stats } = useQuery({ 
    queryKey: ['partnerStats', user?.id], 
    queryFn: () => affiliateService.getStats(user?.id || '') 
  });

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: productService.getProducts
  });

  const affiliateLink = `${window.location.origin}/p/dexspace-exclusive?partner=${user?.id}`;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0
    }
  };

  return (
    <PageContainer
      variant="dashboard"
      headerVariant="large"
      withHeaderOffset
      withBottomTabs
      className="space-y-6 relative z-10 pb-20 pt-0 bg-bg-soft/30"
    >
      {/* Standardized Header for Partner Hub */}
      <MobileLargeHeader 
        title={t('partner_dashboard')}
        isScrolled={isScrolled}
        showModeBadge={false}
        mode="partner"
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-7 relative"
      >
        {/* 1. Hero Section: Status & Prime Link */}
        <motion.div variants={itemVariants} className="space-y-4">
          <PartnerStatusCard 
            confirmed={stats?.confirmed || 0}
            pending={stats?.pending || 0}
            paid={stats?.paid || 0}
          />
          <AffiliateLinkCard affiliateLink={affiliateLink} />
        </motion.div>

        {/* 2. Quick Actions Row */}
        <motion.div variants={itemVariants} className="flex gap-3 overflow-x-auto pb-1 no-scrollbar text-center">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-none rounded-2xl bg-white border-border-subtle/50 px-4 py-8 flex flex-col gap-2 items-center min-w-[100px] hover:border-partner-primary/30 transition-all shadow-sm"
            onClick={() => navigate('/app/partner/payouts')}
          >
            <div className="w-10 h-10 rounded-xl bg-partner-soft text-partner-primary flex items-center justify-center shadow-inner">
              <Wallet size={20} />
            </div>
            <CaptionText weight={800} className="uppercase tracking-tighter text-[10px]">{t('withdraw')}</CaptionText>
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-none rounded-2xl bg-white border-border-subtle/50 px-4 py-8 flex flex-col gap-2 items-center min-w-[100px] hover:border-partner-primary/30 transition-all shadow-sm"
            onClick={() => navigate('/app/partner/stats')}
          >
            <div className="w-10 h-10 rounded-xl bg-info/10 text-info flex items-center justify-center shadow-inner">
              <BarChart3 size={20} />
            </div>
            <CaptionText weight={800} className="uppercase tracking-tighter text-[10px]">{t('report')}</CaptionText>
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-none rounded-2xl bg-white border-border-subtle/50 px-4 py-8 flex flex-col gap-2 items-center min-w-[100px] hover:border-partner-primary/30 transition-all shadow-sm"
            onClick={() => navigate('/app/partner/campaigns')}
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shadow-inner">
              <Megaphone size={20} />
            </div>
            <CaptionText weight={800} className="uppercase tracking-tighter text-[10px]">{t('materials')}</CaptionText>
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-none rounded-2xl bg-white border-border-subtle/50 px-4 py-8 flex flex-col gap-2 items-center min-w-[100px] hover:border-partner-primary/30 transition-all shadow-sm"
            onClick={() => navigate('/app/support/help')}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner">
              <Briefcase size={20} />
            </div>
            <CaptionText weight={800} className="uppercase tracking-tighter text-[10px]">{t('support')}</CaptionText>
          </Button>
        </motion.div>

        {/* 3. Real Performance Grid */}
        <Section 
          title={t('partner_performance_today')}
          description={t('partner_realtime_tracking')}
          icon={Target}
          iconColor="text-partner-primary"
          withBar
          action={{ 
            label: t('partner_view_stats'), 
            onClick: () => navigate('/app/partner/stats') 
          }}
          className="pt-2"
        >
          <div className="grid grid-cols-2 gap-3 mt-4">
            <MetricCard 
              label={t('partner_clicks')}
              value="1,248"
              subValue={t('performance_clicks_desc')}
              icon={MousePointer2}
              className="rounded-3xl border border-border-subtle/50"
              iconClassName="bg-info/10 text-info"
            />
            <MetricCard 
              label={t('profile_orders')}
              value={stats?.ordersCount || 0}
              subValue={t('performance_orders_desc')}
              icon={ShoppingCart}
              className="rounded-3xl border border-border-subtle/50"
              iconClassName="bg-emerald-50 text-emerald-600"
            />
            <MetricCard 
              label={t('conversion_rate')}
              value="3.1%"
              icon={TrendingUp}
              className="col-span-2 rounded-3xl border border-border-subtle/50"
              iconClassName="bg-partner-soft text-partner-primary"
            />
          </div>
        </Section>

        {/* 4. Campaigns / Marketplace Spotlight */}
        <Section 
          title={t('highlight_products')}
          description={t('partner_products_top_commission_sub')}
          icon={Sparkles}
          iconColor="text-customer-primary"
          withBar
          action={{ 
            label: t('all'), 
            onClick: () => navigate('/app/partner/marketplace') 
          }}
          className="pt-2"
        >
          <div className="mt-4">
            <ProductGrid className="gap-4">
              {products.slice(0, 4).map((p, idx) => (
                <motion.div 
                  key={p.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  className="w-full"
                >
                  <ProductCard product={p} mode="partner" />
                </motion.div>
              ))}
            </ProductGrid>
          </div>
        </Section>
      </motion.div>

    </PageContainer>
  );
};

