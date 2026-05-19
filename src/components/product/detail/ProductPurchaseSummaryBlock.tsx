import { PriceText, CaptionText, Text } from '../../ui/Typography';
import { cn } from '../../../lib/utils';
import { useTranslation } from '../../../lib/i18n';
import { Ticket } from 'lucide-react';
import { ProductQuantitySelector } from './ProductQuantitySelector';
import { formatMoney } from '../../../utils/money';

interface ProductPurchaseSummaryBlockProps {
  price: number;
  salePrice?: number;
  tickets?: number;
  quantity?: number;
  onQuantityChange?: (value: number) => void;
  className?: string;
}

export const ProductPurchaseSummaryBlock = ({ 
  price, 
  salePrice, 
  tickets = 1,
  quantity,
  onQuantityChange,
  className 
}: ProductPurchaseSummaryBlockProps) => {
  const { t } = useTranslation();
  
  const discountPercent = salePrice && price > salePrice 
    ? Math.round(((price - salePrice) / price) * 100) 
    : 0;

  return (
    <div className={cn("bg-white p-5 rounded-[28px] border border-border-subtle/50 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col gap-5", className)}>
      <div className="flex items-start justify-between">
        {/* Column 1: Prices */}
        <div className="flex flex-col items-start flex-1 min-w-0 pr-4">
          {/* Current price */}
          <PriceText size="lg" color="dark" className="truncate w-full leading-none italic">
            {formatMoney(salePrice || price)}
          </PriceText>
          
          {/* Old price & Discount */}
          {salePrice && price > salePrice && (
            <div className="flex items-center gap-2.5 mt-2">
              <div className="px-2 py-0.5 bg-sale-soft text-sale-text rounded-lg font-black text-[10px] leading-tight tracking-[0.05em] border border-sale-primary/10">
                SAVE {discountPercent}%
              </div>
              <Text variant="body-sm" color="disabled" weight={700} className="line-through decoration-text-disabled/40 font-heading italic">
                {formatMoney(price)}
              </Text>
            </div>
          )}
        </div>

        {/* Column 2: Quantity Selector (Top Right) */}
        {quantity !== undefined && onQuantityChange && (
          <div className="shrink-0">
            <ProductQuantitySelector value={quantity} onChange={onQuantityChange} />
          </div>
        )}
      </div>
      
      {/* Footer Area: Reward & Trust */}
      <div className="flex items-center justify-between pt-4 border-t border-dashed border-border-subtle/60">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-reward-soft flex items-center justify-center border border-reward-primary/10">
            <Ticket size={16} className="text-reward-primary" strokeWidth={2.5} />
          </div>
          <div>
            <CaptionText weight={800} className="uppercase tracking-[0.1em] text-text-muted leading-none mb-0.5">Reward Points</CaptionText>
            <Text variant="body-sm" weight={800} className="text-reward-text leading-none font-heading italic">{tickets} {t('ticket')}</Text>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-bg-soft rounded-xl border border-border-subtle/40">
           <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
           <CaptionText weight={800} className="uppercase tracking-wider text-text-muted">In Stock</CaptionText>
        </div>
      </div>
    </div>
  );
};
