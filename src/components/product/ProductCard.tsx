import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types/product';
import { Text, LabelText, CardTitle, CaptionText, MetricText, PriceText } from '../ui/Typography';
import { cn } from '../../lib/utils';
import { ProductImage } from './ProductImage';
import { ProductPrice } from './ProductPrice';
import { ProductBadges } from './ProductBadges';
import { Badge, Button } from '../ui';
import { ShoppingBag, Ticket, Star, Zap, Copy, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '../../lib/i18n';
import { useStore } from '../../store';
import { formatMoney } from '../../utils/money';

interface ProductCardProps {
  product: Product;
  className?: string;
  mode?: 'customer' | 'partner';
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  className,
  mode = 'customer'
}) => {
  const { t } = useTranslation();
  const { user } = useStore();
  const [copied, setCopied] = React.useState(false);
  
  const isPartner = mode === 'partner';
  const accentColor = isPartner ? 'text-partner-primary' : 'text-customer-primary';
  const accentHover = isPartner ? 'hover:border-partner-primary/20' : 'hover:border-customer-primary/20';

  const commissionPrice = (product.salePrice || product.price) * (product.commissionRate / 100);

  const copyLink = (e: React.MouseEvent) => {
    e.preventDefault();
    if (user?.id) {
       const link = `${window.location.origin}/p/${product.slug}?partner=${user.id}`;
       navigator.clipboard.writeText(link);
       setCopied(true);
       setTimeout(() => setCopied(false), 2000);
    }
  };

  const productUrl = isPartner 
    ? `/app/partner/marketplace/products/${product.slug}`
    : `/app/products/${product.slug}`;

  return (
    <Link 
      to={productUrl} 
      className={cn(
        "group flex flex-col bg-surface rounded-2xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-border-subtle/50 transition-all active:scale-[0.98] hover:shadow-[0_8px_20px_rgba(0,0,0,0.04)]",
        accentHover,
        className
      )}
    >
      <div className="relative aspect-square bg-bg-soft overflow-hidden">
        <ProductImage 
          src={product.images?.[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          overlay={
            <>
              {isPartner ? (
                <div className="absolute top-2 right-2">
                  <button 
                    onClick={copyLink}
                    className={cn(
                      "flex items-center justify-center w-7 h-7 rounded-lg shadow-xl transition-all duration-300 backdrop-blur-xl border",
                      copied 
                        ? "bg-partner-primary text-white border-partner-primary/20 scale-110" 
                        : "bg-white/80 text-partner-primary border-white hover:bg-white hover:scale-105"
                    )}
                  >
                    {copied ? <CheckCircle2 size={20} strokeWidth={2} /> : <Copy size={20} strokeWidth={2} />}
                  </button>
                </div>
              ) : (
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  <ProductBadges hot={product.price > 1000000} sale={!!product.salePrice} size="xxs" />
                </div>
              )}
            </>
          }
        />
        
         {isPartner && (
           <div className="absolute bottom-2 left-2 flex items-center gap-1 px-1.5 py-0.5 bg-black/60 backdrop-blur-xl rounded-lg border border-white/10 shadow-lg">
              <Zap size={20} strokeWidth={2} className="text-partner-primary fill-partner-primary animate-pulse" />
              <CaptionText weight={900} color="white" className="text-[7px] uppercase tracking-[0.05em] font-heading italic">
                +{product.commissionRate}%
              </CaptionText>
           </div>
        )}
      </div>
      
      {/* Product Info */}
      <div className="p-3 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-1.5">
          <LabelText weight={400} className="text-[11px] uppercase tracking-tight text-text-muted/60">
            {product.brand || product.category}
          </LabelText>
          <div className="flex items-center gap-0.5">
            <Star size={11} strokeWidth={2} className="text-yellow-500 fill-yellow-500" />
            <CaptionText weight={700} className="text-[11px]">4.8</CaptionText>
          </div>
        </div>
        
        <CardTitle 
          size="sm"
          numberOfLines={2}
          className={cn(
            "mb-2.5 text-text-primary transition-colors leading-[1.2]",
            isPartner ? "group-hover:text-partner-primary" : "group-hover:text-customer-primary"
          )}
        >
          {product.name}
        </CardTitle>
        
        {/* Footer Area */}
        <div className="mt-auto pt-2 border-t border-border-subtle/20 font-mono italic">
          {isPartner ? (
             <div className="flex flex-col">
                <div className="flex items-center justify-between">
                   <MetricText size="sm" className="text-partner-primary">
                      {formatMoney(commissionPrice)}
                   </MetricText>
                   <PriceText size="xs" color="muted" className="opacity-30 scale-90 origin-right">
                      {product.commissionRate}%
                   </PriceText>
                </div>
             </div>
          ) : (
            <div className="flex items-center justify-between">
              <ProductPrice 
                price={product.price} 
                salePrice={product.salePrice}
                size="mini"
                className="!gap-1 opacity-90"
              />
              <div className="w-8 h-8 rounded-md bg-bg-soft flex items-center justify-center text-text-muted group-hover:bg-customer-primary group-hover:text-white transition-all transform group-hover:scale-105 active:scale-95">
                <ShoppingBag size={20} strokeWidth={2} />
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

