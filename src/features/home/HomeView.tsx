import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'motion/react';
import { ShoppingBag, Briefcase, Search, Sparkles, TrendingUp, Gift, Layers, Zap, Share2, Ticket, ArrowUpRight, Package } from 'lucide-react';
import { Text, Heading, ScreenTitle, SectionTitle, CardTitle, BodyText, LabelText, CaptionText, PriceText } from '../../components/ui/Typography';
import { productService } from '../../services/product.service';
import { ProductList } from '../products/ProductList';
import { Badge } from '../../components/ui/Badge';
import { MobileLargeHeader } from '../../components/header';
import { useAppMode } from '../../hooks/useAppMode';
import { Button, IconButton, SearchInput, StatusTerminal } from '../../components/ui';
import { cn } from '../../lib/utils';
import { PageContainer, Section } from '../../components/layout';
import { CategoryMenu } from '../../components/product/CategoryMenu';
import { useTranslation } from '../../lib/i18n';
import { useScroll } from '../../hooks/useScroll';

import { HomeSlider } from '../../components/banner/HomeSlider';

export const HomeView = () => {
  const navigate = useNavigate();
  const { mode, setMode } = useAppMode();
  const { t, language } = useTranslation();
  const isScrolled = useScroll(20);

  const { data: products = [], isLoading } = useQuery({ 
    queryKey: ['products'], 
    queryFn: productService.getProducts 
  });

  const categories = [
    { name: t('home_flash_sale'), icon: Zap, color: 'text-sale-text', bg: 'bg-sale-soft' },
    { name: t('ticket'), icon: Gift, color: 'text-reward-text', bg: 'bg-reward-soft' },
    { name: t('home_group_buy'), icon: Layers, color: 'text-customer-primary', bg: 'bg-customer-soft' },
    { name: t('home_featured'), icon: Sparkles, color: 'text-reward-primary', bg: 'bg-reward-soft/50' },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
  };

  return (
    <PageContainer 
      variant="mobile" 
      headerVariant="large"
      withHeaderOffset 
      withBottomTabs
      className="space-y-0 max-w-4xl pb-12"
    >
      <MobileLargeHeader 
        title="BuyXShare"
        showModeBadge={false}
        isScrolled={isScrolled}
        mode={mode === 'partner' ? 'partner' : 'customer'}
      />

      <div className="space-y-4 pb-0">
          {/* Search Bar - Premium Floating Style */}
          <SearchInput 
            readOnly
            className="-mt-4"
            placeholder={t('home_search_placeholder')}
            onClick={() => navigate('/app/search')}
            onTrendingClick={() => navigate('/app/search')}
          />
        
          {/* Hero Slider */}
          <motion.div variants={itemVariants} className="col-span-2 w-full">
            <HomeSlider />
          </motion.div>
        </div>

        <div className="mb-0 mt-0">
          <CategoryMenu />
        </div>

        {/* Partner Commission Section - Technical / Mission Control Style */}
        {mode === 'partner' && (
          <StatusTerminal 
            title={t('partner_elite_portfolio')}
            subtitle={t('partner_performance_terminal')}
            badgeLabel="PLATINUM"
            className="mb-6 md:mb-8"
            stats={[
              { label: t('home_next_payout'), value: '24 MAY' },
              { 
                label: t('home_bonus'), 
                value: 'BOOST ACTIVE', 
                type: 'highlight',
                icon: <Zap size={10} className="text-partner-primary fill-partner-primary" />
              }
            ]}
          />
        )}

        {/* Featured Items - List Style */}
        <Section 
          title={t('home_for_you')} 
          description={t('home_personal_curation')}
          icon={Sparkles}
          withBar
          iconColor="text-customer-primary"
          action={{ label: t('view_more'), onClick: () => navigate('/app/categories') }}
          className="pb-4"
        >
          <div className="mt-1">
            <ProductList products={products} isLoading={isLoading} />
          </div>
        </Section>
      </PageContainer>
  );
};

