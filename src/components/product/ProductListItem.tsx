import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types/product';
import { cn } from '../../lib/utils';
import { ProductImage } from './ProductImage';
import { ProductPrice } from './ProductPrice';
import { Badge, IconButton } from '../ui';
import { Ticket, ChevronRight, Zap, Copy, CheckCircle2 } from 'lucide-react';
import { formatMoney } from '../../utils/money';
import { Text, CaptionText } from '../ui/Typography';
import { useStore } from '../../store';

interface ProductListItemProps {
  product: Product;
  className?: string;
  mode?: 'customer' | 'partner';
}

export const ProductListItem: React.FC<ProductListItemProps> = ({ 
  product, 
  className,
  mode = 'customer'
}) => {
  const { user } = useStore();
  const [copied, setCopied] = React.useState(false);

  const isPartner = mode === 'partner';
  
  const productUrl = isPartner 
    ? `/app/partner/marketplace/products/${product.slug}`
    : `/app/products/${product.slug}`;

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

  return (
    <Link 
      to={productUrl}
      className={cn(
        "flex gap-4 px-4 py-4 border-b border-border-subtle/40 last:border-b-0 hover:bg-bg-soft transition-all group items-center min-h-[110px]", 
        className
      )}
    >
      {/* Product Image */}
      <div className="relative w-[88px] h-[88px] rounded-[20px] bg-bg-soft overflow-hidden shrink-0 border border-border-subtle/20 group-hover:scale-[1.02] transition-transform">
        <ProductImage 
          src={product.images?.[0]} 
          alt={product.name} 
        />
        {isPartner && (
            <div className="absolute top-1 right-1">
              <div className="bg-partner-primary p-2 rounded-lg text-white shadow-lg">
                <Zap size={20} strokeWidth={2} fill="currentColor" />
              </div>
            </div>
        )}
      </div>
      
      {/* Product Info */}
      <div className="flex-1 flex flex-col justify-center min-w-0">
        <CaptionText weight={400} className="text-[11px] text-text-disabled uppercase tracking-tight mb-1" >
          {product.brand}
        </CaptionText>
        <Text 
           weight={700}
           className={cn(
             "line-clamp-1 leading-none text-text-primary text-[15px] mb-2 font-heading transition-colors",
             isPartner ? "group-hover:text-partner-primary" : "group-hover:text-customer-primary"
           )}
        >
          {product.name}
        </Text>
        
        {isPartner ? (
           <div className="flex items-center gap-4">
              <div>
                <CaptionText weight={800} className="text-[8px] text-[#059669] uppercase tracking-widest mb-0.5 leading-none">EARN</CaptionText>
                <Text weight={900} className="text-[17px] text-partner-primary tracking-tighter leading-none font-mono italic">
                  {formatMoney(commissionPrice)}
                </Text>
              </div>
              <div className="h-6 w-px bg-border-subtle/40" />
              <div>
                <CaptionText weight={800} className="text-[8px] text-text-disabled uppercase tracking-widest mb-0.5 leading-none">RETAIL</CaptionText>
                <Text weight={700} className="text-[13px] text-text-muted tracking-tighter leading-none font-mono opacity-60">
                   {formatMoney(product.salePrice || product.price)}
                </Text>
              </div>
           </div>
        ) : (
          <ProductPrice 
            price={product.price} 
            salePrice={product.salePrice}
            size="sm"
            className="font-mono italic font-bold"
          />
        )}
      </div>
      
      {/* Actions / Info Area */}
      <div className="flex items-center gap-2">
        {isPartner ? (
          <IconButton 
             icon={copied ? <CheckCircle2 size={20} strokeWidth={2} /> : <Copy size={20} strokeWidth={2} />} 
             onClick={copyLink}
             variant={copied ? "primary" : "ghost"}
             size="sm"
             className={cn(
               "rounded-xl h-10 w-10 border transition-all",
               !copied && "border-border-subtle text-text-disabled hover:bg-partner-soft hover:text-partner-primary hover:border-partner-primary/30"
             )}
             label="Copy Affiliate Link"
          />
        ) : (
          <div className="w-8 h-8 flex items-center justify-center text-text-disabled opacity-30 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
            <ChevronRight size={20} strokeWidth={2} />
          </div>
        )}
      </div>
    </Link>
  );
};
