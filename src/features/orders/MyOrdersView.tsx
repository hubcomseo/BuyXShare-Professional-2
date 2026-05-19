import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Package, 
  CreditCard, 
  Truck, 
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';

import { MobileLargeHeader } from '../../components/header/MobileLargeHeader';
import { PageContainer } from '../../components/layout/PageContainer';
import { Input } from '../../components/ui';
import { ProductErrorState } from '../../components/product/ProductStates';
import { OrderCard, OrderStatusTabs, OrderEmptyState, TabStatus } from '../../components/order';
import { orderService } from '../../services/order.service';
import { productService } from '../../services/product.service';
import { rewardService } from '../../services/reward.service';
import { useStore } from '../../store';
import { useAppMode } from '../../hooks/useAppMode';
import { RewardTicket } from '../../types/reward';

import { HeaderSpacer } from '../../components/layout';
import { useHeaderHeight } from '../../hooks/useHeaderHeight';
import { useTranslation } from '../../lib/i18n';

export const MyOrdersView = () => {
  const { user } = useStore();
  const { mode: appMode } = useAppMode();
  const { t, language } = useTranslation();
  const [activeTab, setActiveTab] = React.useState<TabStatus>('all');
  const [searchQuery, setSearchQuery] = React.useState('');

  const { data: orders = [], isLoading: ordersLoading, isError: ordersError, refetch: refetchOrders } = useQuery({
    queryKey: ['orders', user?.id],
    queryFn: () => orderService.getOrders(user?.id || ''),
    enabled: !!user?.id,
  });

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: productService.getProducts,
  });

  const { data: rewards = [] } = useQuery({
    queryKey: ['rewards', user?.id],
    queryFn: () => rewardService.getRewards(user?.id || ''),
    enabled: !!user?.id,
  });

  const productMap = React.useMemo(() => {
    return products.reduce((acc, p) => {
      acc[p.id] = p;
      return acc;
    }, {} as Record<string, any>);
  }, [products]);

  const rewardMap = React.useMemo(() => {
    return rewards.reduce((acc, r) => {
      acc[r.orderId] = r;
      return acc;
    }, {} as Record<string, RewardTicket>);
  }, [rewards]);

  const stats = React.useMemo(() => {
    return {
      all: orders.length,
      pending: orders.filter(o => o.paymentStatus === 'pending' && o.fulfillmentStatus !== 'cancelled').length,
      processing: orders.filter(o => o.fulfillmentStatus === 'processing' || o.fulfillmentStatus === 'new').length,
      shipped: orders.filter(o => o.fulfillmentStatus === 'shipped').length,
      completed: orders.filter(o => o.fulfillmentStatus === 'completed').length,
      cancelled: orders.filter(o => o.fulfillmentStatus === 'cancelled').length,
    };
  }, [orders]);

  const tabs = [
    { id: 'all', label: t('profile_all'), count: stats.all, icon: <Package size={20} strokeWidth={2} /> },
    { id: 'pending', label: t('orders_payment'), count: stats.pending, icon: <CreditCard size={20} strokeWidth={2} /> },
    { id: 'processing', label: t('orders_processing'), count: stats.processing, icon: <Clock size={20} strokeWidth={2} /> },
    { id: 'shipped', label: t('orders_shipping'), count: stats.shipped, icon: <Truck size={20} strokeWidth={2} /> },
    { id: 'completed', label: t('orders_done'), count: stats.completed, icon: <CheckCircle2 size={20} strokeWidth={2} /> },
    { id: 'cancelled', label: t('orders_cancelled'), count: stats.cancelled, icon: <XCircle size={20} strokeWidth={2} /> },
  ];

  const filteredOrders = React.useMemo(() => {
    let result = orders;
    if (activeTab !== 'all') {
      result = result.filter(o => o.paymentStatus === activeTab || o.fulfillmentStatus === activeTab);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(o => 
        o.orderCode.toLowerCase().includes(q) || 
        productMap[o.productId]?.name.toLowerCase().includes(q)
      );
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [orders, activeTab, searchQuery, productMap]);

  const headerHeight = useHeaderHeight();

  if (ordersError) return <ProductErrorState onRetry={refetchOrders} />;

  return (
    <PageContainer
      variant="mobile"
      headerVariant="large"
      withHeaderOffset
      withBottomTabs
      className="space-y-0"
    >
      <MobileLargeHeader
        title={t('orders_title')}
      />

      <div className="z-30 sticky top-[56px] bg-bg-page/95 backdrop-blur-md border-b border-border-subtle/10">
        <div className="px-4 pt-3 pb-3 space-y-3">
          <Input 
            type="text" 
            placeholder={t('orders_find_placeholder')} 
            leftIcon={<Search size={18} className="text-text-disabled" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 text-[13px] bg-white border border-border-subtle/40 rounded-xl shadow-sm"
          />

          <OrderStatusTabs activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs as any} />
        </div>
      </div>

      <div className="px-4 pb-12 space-y-4">
        {ordersLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white/60 backdrop-blur-xl rounded-[2rem] border border-white/40 p-5 animate-pulse space-y-4 shadow-sm">
               <div className="flex justify-between">
                 <div className="h-4 w-1/3 bg-bg-soft rounded-lg" />
                 <div className="h-4 w-1/4 bg-bg-soft rounded-lg" />
               </div>
               <div className="flex gap-4">
                 <div className="w-16 h-16 bg-bg-soft rounded-2xl" />
                 <div className="flex-1 space-y-2 mt-1">
                   <div className="h-4 w-full bg-bg-soft rounded-lg" />
                   <div className="h-10 w-full bg-bg-soft rounded-xl mt-2" />
                 </div>
               </div>
            </div>
          ))
        ) : filteredOrders.length > 0 ? (
          filteredOrders.map(order => {
            const product = productMap[order.productId];
            const reward = rewardMap[order.id];
            return (
              <OrderCard 
                 key={order.id}
                 order={order} 
                 product={product} 
                 reward={reward} 
                 appMode={appMode} 
              />
            );
          })
        ) : (
          <OrderEmptyState activeTab={activeTab} setActiveTab={setActiveTab} />
        )}
      </div>
    </PageContainer>
  );
};
