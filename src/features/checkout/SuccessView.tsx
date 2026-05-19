import React from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { 
  CheckCircle2, 
  Ticket, 
  ChevronRight, 
  ShieldCheck,
  Share2, 
  Search, 
  PartyPopper,
  Info,
  Gift,
  ArrowRight,
  ShoppingBag,
  MapPin,
  Package
} from 'lucide-react';
import { CheckoutHeader } from '../../components/header/CheckoutHeader';
import { PageContainer, Section } from '../../components/layout';
import { useTranslation } from '../../lib/i18n';
import { Text, Heading, ScreenTitle, SectionTitle, BodyText, LabelText, CaptionText, PriceText, HelperText } from '../../components/ui/Typography';
import { orderService } from '../../services/order.service';
import { rewardService } from '../../services/reward.service';
import { TrackRewardResult } from '../../types/reward';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { OrderTimeline } from '../../components/order/OrderTimeline';
import { Button } from '../../components/ui';
import { ProductCheckoutItem } from '../../components/product/ProductCheckoutItem';
import { productService } from '../../services/product.service';
import { formatMoney } from '../../utils/money';
import { useStore } from '../../store';
import { motion } from 'motion/react';
import { RewardTicketItem } from '../../components/reward';

export const SuccessView = () => {
  const { orderId: paramOrderId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const orderId = paramOrderId || location.state?.orderId;
  const isWebZone = location.pathname.startsWith('/p');

  const { appMode } = useStore();
  const { t } = useTranslation();

  const { data: order } = useQuery({
    queryKey: ['orderDetail', orderId],
    queryFn: async () => {
      // For demo or testing
      if (orderId?.startsWith('demo-')) {
        return {
          id: orderId,
          orderCode: orderId === 'demo-1' ? 'BXDS-9901' : 'BXDS-8824',
          productName: orderId === 'demo-1' ? 'iPhone 15 Pro Max 256GB' : 'iPad Pro M2 11-inch',
          total: orderId === 'demo-1' ? 32990000 : 21490000,
          createdAt: new Date().toISOString(),
          paymentStatus: 'paid',
          paymentMethod: 'qr',
          fulfillmentStatus: orderId === 'demo-1' ? 'completed' : 'shipped',
          reconciliationStatus: orderId === 'demo-1' ? 'reconciled' : 'pending',
          customerName: 'Lê Hoàng An',
          customerAddress: '123 Đường Song Hành, Quận 2, TP. HCM'
        };
      }
      const res = await fetch(`/api/orders`);
      const orders = await res.json();
      return orders.find((o: any) => o.id === orderId);
    },
    enabled: !!orderId
  });

  const { data: product } = useQuery({
    queryKey: ['product', order?.productId],
    queryFn: () => productService.getProductById(order?.productId || ''),
    enabled: !!order?.productId
  });

  const { data: results = { tickets: [], orders: [] } } = useQuery<TrackRewardResult>({
    queryKey: ['orderTickets', orderId],
    queryFn: async () => {
      if (!orderId) return { tickets: [], orders: [] };
      return rewardService.trackTicket(orderId);
    },
    enabled: !!orderId
  });

  const ticket = results.tickets?.[0];

  const handleContinue = () => {
    if (appMode === 'partner') {
      navigate('/app/partner/dashboard');
    } else {
      navigate('/app/home');
    }
  };

  const handleTrack = () => {
    navigate('/p/track');
  };

  const isCOD = order?.paymentMethod === 'cod';

  return (
    <PageContainer
      variant="mobile"
      headerVariant="compact"
      withHeaderOffset
      className="space-y-0 pb-20"
    >
      <CheckoutHeader
        title={t('checkout_success_title')}
        showBack={false}
      />
      
      <div className="flex-1 flex flex-col p-4 w-full max-w-sm mx-auto">
        <div className="flex flex-col items-center text-center space-y-3 pt-6 pb-8">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center text-success mb-2">
             <CheckCircle2 size={32} />
          </div>
          
          <Heading variant="h2" color="dark">
             {t('success_order_received')}
          </Heading>
          <Text color="muted">{t('success_order_code_label')}: <span className="text-text-primary font-bold">{order?.orderCode || '...'}</span></Text>
        </div>

        {/* Reward Ticket Section */}
        {results.tickets?.length > 0 && (
          <Section 
            title={t('success_ticket_pending')} 
            icon={Ticket} 
            iconColor="reward"
            className="mb-6"
          >
             <div className="grid gap-3">
                {results.tickets.map((t: any, index: number) => (
                   <RewardTicketItem 
                     key={t.id}
                     id={t.id}
                     status="pending"
                     rewardType={t.rewardType}
                     ticketCode={t.ticketCode}
                     sequence={t.sequence}
                     orderId={t.orderId}
                     index={index}
                   />
                ))}
             </div>
             <HelperText className="mt-3 leading-snug">
                {t('success_ticket_pending_desc')}
             </HelperText>
          </Section>
        )}

        {/* Order Details Section */}
        <Section 
          title={t('checkout_step_1')} 
          icon={Package} 
          iconColor="primary"
          className="mb-8"
        >
          <div className="space-y-4 bg-white rounded-3xl p-5 border border-border-subtle shadow-sm">
             <div className="flex gap-4 pb-4 border-b border-border-subtle border-dashed">
                <MapPin size={24} className="text-customer-primary shrink-0" strokeWidth={2.5} />
                <div className="min-w-0">
                   <Text weight={700} className="mb-0.5 truncate">{order?.customerName}</Text>
                   <CaptionText color="medium" className="leading-relaxed">{order?.customerAddress}</CaptionText>
                </div>
             </div>

             {product && (
                <div className="pb-4 border-b border-border-subtle border-dashed">
                   <ProductCheckoutItem 
                     image={product.images?.[0]}
                     name={product.name}
                     price={order?.subtotal || product.salePrice || product.price}
                     shippingFee={order?.shippingFee}
                     total={order?.total}
                     isGrouped={false}
                   />
                </div>
             )}
             
             <div className="flex justify-between items-center text-sm pt-1">
                <CaptionText weight={600} color="medium">{t('success_payment_method_label')}</CaptionText>
                <Text weight={800} className="uppercase italic tracking-tight">{isCOD ? t('success_payment_cod') : t('success_payment_transfer')}</Text>
             </div>
          </div>
        </Section>

        <div className="mt-auto pt-6 space-y-3">
          <Button 
            onClick={handleContinue}
            size="xl"
            fullWidth
          >
            {t('success_back_home')}
          </Button>
          
          <Button 
            onClick={handleTrack}
            variant="secondary"
            size="md"
            fullWidth
            leftIcon={<Package size={22} />}
          >
            {t('success_track_order')}
          </Button>
        </div>
      </div>
    </PageContainer>
  );
};
