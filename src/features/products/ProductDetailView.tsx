import React from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { 
  Zap, 
  Share2, 
  CheckCircle2, 
  Star, 
  Ticket, 
  Heart,
  ChevronRight
} from 'lucide-react';
import { 
  Text, 
  PriceText, 
  Eyebrow, 
  SectionTitle,
  CaptionText
} from '../../components/ui/Typography';
import { useStore } from '../../store';
import { productService } from '../../services/product.service';
import { formatMoney } from '../../utils/money';
import { ProductPrice } from '../../components/product/ProductPrice';
import { Button } from '../../components/ui/Button';
import { ErrorState, PageLoading } from '../../components/feedback';
import { PageContainer } from '../../components/layout';
import { useTranslation } from '../../lib/i18n';
import { ProductCard } from '../../components/product/ProductCard';
import { cn } from '../../lib/utils';

import { ProductHeader } from '../../components/header';
import { 
  ProductImageGallery,
  ProductNamePointRow,
  ProductDescriptionSection,
  ProductSpecsSection,
  ProductTrustSection,
  ProductPurchaseSummaryBlock,
  ProductRewardBlock,
  ProductVariantSelector,
  ProductQuantitySelector,
  PartnerEarningSummary,
  PartnerAffiliateLinkBlock,
  PartnerStickyCTA,
  CustomerStickyCTA,
  ProductReviewsSection,
} from '../../components/product/detail';

export const ProductDetailView = ({ isLandingPage }: { isLandingPage?: boolean }) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t, language } = useTranslation();
  const { appMode, user } = useStore();
  const partnerId = searchParams.get('partner') || sessionStorage.getItem('affiliate_partner_id');
  
  const [activeVariant, setActiveVariant] = React.useState<string>('M');
  const [quantity, setQuantity] = React.useState(1);
  const [copied, setCopied] = React.useState(false);
  const [isLiked, setIsLiked] = React.useState(false);

  const { data: product, isLoading, isError } = useQuery({ 
    queryKey: ['product', slug, partnerId], 
    queryFn: () => productService.getProductBySlug(slug || '', partnerId || undefined) 
  });

  const { data: allProducts = [] } = useQuery({
    queryKey: ['products'],
    queryFn: productService.getProducts
  });

  const relatedProducts = React.useMemo(() => {
    if (!product) return [];
    return allProducts
      .filter(p => p.id !== product.id)
      .slice(0, 6);
  }, [allProducts, product]);

  const handleCopy = () => {
    const baseUrl = window.location.origin;
    const shareUrl = `${baseUrl}/p/${product?.slug}?partner=${user?.id}`;
    
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBack = () => {
    if (appMode === 'partner') {
      navigate('/app/partner/marketplace');
    } else {
      navigate('/app/home');
    }
  };

  const handleBuyNow = () => {
    if (isLandingPage) {
      navigate(`/p/${product?.slug}/order${partnerId ? `?partner=${partnerId}` : ''}`);
    } else {
      navigate(`/app/products/${product?.slug}/order`);
    }
  };

  if (isLoading) return <PageLoading />;
  if (!product || isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-bg-base p-10 text-center">
        <ErrorState 
          title="Product Not Found"
          description="The link might be broken or the product is no longer available."
          onRetry={handleBack} 
        />
      </div>
    );
  }

  const isPartner = appMode === 'partner';
  
  const mockSpecs = language === 'vi' ? {
    'Chất liệu': 'Cotton & Polyester',
    'Phân loại': 'Đồ thể thao cao cấp',
    'Bảo hành': '12 tháng chính hãng',
    'Xuất xứ': 'Nhập khẩu'
  } : {
    'Material': 'Cotton & Polyester',
    'Category': 'Premium Sportswear',
    'Warranty': '12 months official',
    'Origin': 'Imported'
  };

  return (
    <PageContainer 
      variant="product" 
      headerVariant="none"
      withStickyCTA
      className="relative min-h-screen bg-bg-base"
    >
      <ProductHeader
        title={product.name}
        brand={product.brand}
        onBack={handleBack}
        onShare={handleCopy}
      />

      <div className="flex flex-col">
        {/* 1. Image Gallery - 16px gap after it handled by container padding or margin */}
        <ProductImageGallery images={product.images} productName={product.name} />

        <div className="px-5 pt-4 pb-32 flex flex-col">
          {/* CUSTOMER HIERARCHY */}
          {!isPartner ? (
            <div className="flex flex-col">
              {/* Product Info Row - Name, Brand, Like */}
              <ProductNamePointRow 
                brand={product.brand} 
                id={product.id}
                name={product.name} 
                isLiked={isLiked}
                onLikeToggle={() => setIsLiked(!isLiked)}
                onRatingClick={() => {
                  document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                mode="customer"
              />

              {/* Purchase Summary - Price, Discount, Rating - Spacing: 14px */}
              <ProductPurchaseSummaryBlock 
                price={product.price} 
                salePrice={product.salePrice}
                quantity={quantity}
                onQuantityChange={setQuantity}
                className="mt-[14px]"
              />

              {/* Variant Selector - Spacing: 24px */}
              <ProductVariantSelector 
                label={t('product_select_size')}
                options={['S', 'M', 'L', 'XL']}
                disabledOptions={['L']}
                selectedOption={activeVariant}
                onSelect={setActiveVariant}
                className="mt-[24px]"
              />

              {/* Trust Section - Spacing: 32px */}
              <ProductTrustSection className="mt-[32px]" />

              {/* Description, Specs, Reviews - Spacing: 32px */}
              <div className="mt-[32px] border-t border-border-subtle pt-[20px] space-y-[32px]">
                <ProductDescriptionSection description={product.description} />
                <ProductSpecsSection specs={mockSpecs} />
                <div id="reviews-section">
                  <ProductReviewsSection />
                </div>
              </div>

              {/* Related Products - Spacing: 28px */}
              {relatedProducts.length > 0 && (
                <div className="mt-[28px] space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <SectionTitle size="lg" className="m-0">{t('product_similar')}</SectionTitle>
                    <Button variant="action" onClick={() => {}} rightIcon={<ChevronRight size={22} className="text-text-secondary" />}>
                      {t('product_view_all')}
                    </Button>
                  </div>
                  <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-5 px-5 pb-5">
                    {relatedProducts.map(p => (
                      <ProductCard key={p.id} product={p} className="w-[160px] shrink-0" />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* PARTNER HIERARCHY (Matching Customer Hierarchy) */
            <div className="flex flex-col">
              <ProductNamePointRow 
                brand={product.brand} 
                id={product.id}
                name={product.name} 
                isLiked={isLiked}
                onLikeToggle={() => setIsLiked(!isLiked)}
                onRatingClick={() => {
                  document.getElementById('reviews-section-partner')?.scrollIntoView({ behavior: 'smooth' });
                }}
                mode="partner"
              />

              <div className="mt-[14px] space-y-4">
                <PartnerEarningSummary 
                  price={product.salePrice || product.price} 
                  commissionRate={product.commissionRate || 15} 
                />

                <div className="px-5 py-4 bg-bg-soft rounded-[20px] border border-border-subtle flex items-center justify-between shadow-sm">
                  <div className="space-y-0.5">
                    <CaptionText color="disabled" weight={700} className="uppercase tracking-widest italic">{t('product_customer_price')}</CaptionText>
                    <Text weight={800} className="text-xl text-customer-primary tracking-tight">{formatMoney(product.salePrice || product.price)}</Text>
                  </div>
                  {product.salePrice && product.salePrice < product.price && (
                    <div className="text-right">
                      <CaptionText color="disabled" weight={700} className="uppercase tracking-widest italic">{t('product_market_price')}</CaptionText>
                      <Text variant="body-sm" color="disabled" className="block mt-1 line-through">{formatMoney(product.price)}</Text>
                    </div>
                  )}
                </div>
              </div>

              <ProductVariantSelector 
                label={t('product_select_size')}
                options={['S', 'M', 'L', 'XL']}
                disabledOptions={['L']}
                selectedOption={activeVariant}
                onSelect={setActiveVariant}
                className="mt-[24px]"
              />

              <ProductTrustSection className="mt-[32px]" />

              <div className="mt-[32px] border-t border-border-subtle pt-[20px] space-y-[32px]">
                <ProductDescriptionSection description={product.description} />
                <ProductSpecsSection specs={mockSpecs} />
                <div id="reviews-section-partner">
                  <ProductReviewsSection />
                </div>
              </div>

              <div className="mt-[28px]">
                <PartnerAffiliateLinkBlock slug={product.slug} partnerId={user?.id} />
              </div>

              {/* Related Products - Spacing: 28px */}
              {relatedProducts.length > 0 && (
                <div className="mt-[28px] space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-4 rounded-full bg-partner-primary" />
                      <SectionTitle size="lg" className="m-0 text-partner-primary">{t('product_other_best_sellers')}</SectionTitle>
                    </div>
                    <Button variant="action" onClick={() => {}} rightIcon={<ChevronRight size={22} className="text-text-secondary" />}>
                      {t('product_view_all')}
                    </Button>
                  </div>
                  <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-5 px-5 pb-5">
                    {relatedProducts.map(p => (
                      <ProductCard 
                        key={p.id} 
                        product={p} 
                        mode="partner" 
                        className="w-[160px] shrink-0" 
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Sticky CTA */}
      {!isPartner ? (
        <CustomerStickyCTA 
          price={product.salePrice || product.price} 
          quantity={quantity}
          onBuy={handleBuyNow} 
        />
      ) : (
        <PartnerStickyCTA 
          price={product.salePrice || product.price}
          slug={product.slug}
          partnerId={user?.id}
          onShare={handleCopy}
          isCopied={copied}
        />
      )}
    </PageContainer>
  );
};
