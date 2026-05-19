import React from 'react';
import { motion } from 'motion/react';
import { Text, CaptionText, PriceText } from '../ui/Typography';
import { PaymentStatusBadge, FulfillmentStatusBadge, RewardStatusBadge } from '../ui';
import { formatMoney } from '../../utils/money';
import { Order } from '../../types/order';
import { RewardTicket } from '../../types/reward';
import { Product } from '../../types/product';
import { AppMode } from '../../theme/roleColors';
import { useNavigate } from 'react-router-dom';
import { OrderActions } from './OrderActions';

import { useTranslation } from '../../lib/i18n';

import { Card } from '../ui';

interface OrderCardProps {
  order: Order;
  product?: Product;
  reward?: RewardTicket;
  appMode: AppMode;
  onAction?: () => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, product, reward, appMode, onAction }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const isPartner = appMode === 'partner';
  const commission = product ? (product.salePrice || product.price) * ((product.commissionRate || 0) / 100) : 0;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => navigate(`/app/orders/${order.id}`)}
    >
      <Card 
        variant="glossy" 
        padding="md" 
        className="border-white/40 hover:border-customer-primary/30 transition-all cursor-pointer relative overflow-hidden group shadow-lg shadow-black/[0.02] active:scale-[0.98] duration-300"
      >
        {/* Top Header Row */}
        <div className="flex justify-between items-center mb-3.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-text-muted bg-bg-soft px-1.5 py-0.5 rounded uppercase tracking-wider">#{order.orderCode.slice(-6)}</span>
            <CaptionText color="medium">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</CaptionText>
          </div>
          <FulfillmentStatusBadge status={order.fulfillmentStatus} size="xxs" />
        </div>

        <div className="flex gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white border border-border-subtle shrink-0 shadow-sm relative p-1 group-hover:scale-105 transition-transform duration-500">
            <img src={product?.images?.[0]} className="w-full h-full object-cover rounded-xl" alt="" />
          </div>
          
          <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
            <div>
              <Text variant="body-sm" weight={700} className="line-clamp-1 text-text-primary pr-2">{product?.name}</Text>
              <div className="flex items-center gap-1.5 mt-1.5">
                 <PaymentStatusBadge status={order.paymentStatus} size="xxs" />
                 {reward && <RewardStatusBadge status={reward.status} size="xxs" />}
              </div>
            </div>
            
            <div className="flex items-end justify-between mt-2.5">
              <PriceText weight={800} size="sm" color="dark">{formatMoney(order.total)}</PriceText>
              
              {isPartner && commission > 0 && (
                 <div className="bg-partner-soft/50 px-2 py-0.5 rounded-full border border-partner-border/30">
                   <span className="text-partner-text font-bold text-[9px] tracking-tight">{t('partner_commission')}: {formatMoney(commission)}</span>
                 </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-border-subtle/40" onClick={(e) => e.stopPropagation()}>
          <OrderActions order={order} reward={reward} onAction={onAction} />
        </div>
      </Card>
    </motion.div>
  );
};
