import React from 'react';
import { Search, Filter, History, TrendingUp, X, ArrowLeft, Zap, Smartphone, Home as HomeIcon, Sparkles } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MobileLargeHeader } from '../../components/header/MobileLargeHeader';
import { 
  Text, 
  ScreenTitle, 
  SectionTitle, 
  CardTitle,
  LabelText,
  BodyText,
  CaptionText, 
} from '../../components/ui/Typography';
import { productService } from '../../services/product.service';
import { formatMoney } from '../../utils/money';
import { Product } from '../../types/product';
import { Button, IconButton, Input } from '../../components/ui';
import { useStore } from '../../store';
import { PageContainer, SectionHeader } from '../../components/layout';
import { ProductListItem } from '../../components/product/ProductListItem';
import { ProductCard } from '../../components/product/ProductCard';
import { ProductGrid } from '../../components/product/ProductGrid';
import { ProductSkeleton, ProductEmptyState, ProductHorizontalSkeleton } from '../../components/product/ProductStates';
import { Logo } from '../../components/Logo';
import { useAppMode } from '../../hooks/useAppMode';
import { cn } from '../../lib/utils';
import { getRoleColors } from '../../theme/roleColors';
import { useTranslation, TranslationKey } from '../../lib/i18n';
import { HeaderSpacer } from '../../components/layout';

import { useSearchParams } from 'react-router-dom';

import { ListingToolbar } from '../../components/product/ListingToolbar';
import { ProductFilterDrawer } from '../../components/search/ProductFilterDrawer';
import { SearchInput } from '../../components/ui';

export const SearchView = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const initialGroup = searchParams.get('group');
  const { t, language } = useTranslation();

  const [query, setQuery] = React.useState(initialCategory || initialGroup || '');
  const [isFocused, setIsFocused] = React.useState(false);
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = React.useState(false);

  // Initialize filters from search params
  const [activeFilters, setActiveFilters] = React.useState<{
    sort: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
  }>(() => ({
    sort: searchParams.get('sort') || 'newest',
    brand: searchParams.get('brand') || undefined,
    minPrice: searchParams.get('minPrice') || undefined,
    maxPrice: searchParams.get('maxPrice') || undefined,
  }));

  // Sync filters to URL
  const handleApplyFilters = (filters: any) => {
    setActiveFilters(filters);
    const newParams = new URLSearchParams(searchParams);
    newParams.set('sort', filters.sort);
    if (filters.brand) newParams.set('brand', filters.brand);
    else newParams.delete('brand');
    if (filters.minPrice) newParams.set('minPrice', filters.minPrice);
    else newParams.delete('minPrice');
    if (filters.maxPrice) newParams.set('maxPrice', filters.maxPrice);
    else newParams.delete('maxPrice');
    setSearchParams(newParams);
  };

  const handleResetFilters = () => {
    const defaultFilters = { sort: 'newest' };
    setActiveFilters(defaultFilters);
    const newParams = new URLSearchParams(searchParams);
    newParams.set('sort', 'newest');
    newParams.delete('brand');
    newParams.delete('minPrice');
    newParams.delete('maxPrice');
    setSearchParams(newParams);
  };

  const inputRef = React.useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { mode: appMode } = useAppMode();
  const isPartner = appMode === 'partner';
  
  const accentColor = isPartner ? 'text-partner-primary' : 'text-customer-primary';

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: productService.getProducts
  });

  const filtered = React.useMemo(() => {
    if (!query) return [];
    
    let base = products.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) || 
      p.brand.toLowerCase().includes(query.toLowerCase()) ||
      p.category?.toLowerCase().includes(query.toLowerCase())
    );

    if (query.toLowerCase() === 'best sellers') {
      base = products.slice(0, 10);
    } else if (query.toLowerCase() === 'new arrivals') {
      base = [...products].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    // Apply Filters
    if (activeFilters.brand) {
      base = base.filter(p => p.brand === activeFilters.brand);
    }
    if (activeFilters.minPrice) {
      base = base.filter(p => p.price >= Number(activeFilters.minPrice));
    }
    if (activeFilters.maxPrice) {
      base = base.filter(p => p.price <= Number(activeFilters.maxPrice));
    }

    // Apply Sort
    if (activeFilters.sort === 'price-low') {
      base.sort((a, b) => a.price - b.price);
    } else if (activeFilters.sort === 'price-high') {
      base.sort((a, b) => b.price - a.price);
    } else if (activeFilters.sort === 'commission') {
      base.sort((a, b) => (b.commissionRate || 0) - (a.commissionRate || 0));
    } else if (activeFilters.sort === 'newest') {
      base.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    
    return base;
  }, [query, products, activeFilters]);

  const recentSearches = ['iPhone 15', 'AirPods Pro', 'MacBook Air', 'S24 Ultra'];

  const handleCancel = () => {
    setQuery('');
    setIsFocused(false);
    inputRef.current?.blur();
  };

  return (
    <PageContainer
      variant="mobile"
      headerVariant="large"
      withHeaderOffset
      withBottomTabs
      className="pb-0"
    >
      <MobileLargeHeader 
        title={t('search_title')}
        isScrolled={isScrolled}
      />

      {/* Search Input Area */}
      <div className={cn(
        "sticky top-[56px] pt-[env(safe-area-inset-top)] z-40 transition-all duration-300 -mx-5 px-5",
        isScrolled ? "bg-white/78 backdrop-blur-[18px]" : "bg-transparent"
      )}>
        <div className="py-3">
          <SearchInput 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onClear={handleCancel}
            placeholder={isPartner ? t('search_placeholder_partner') : t('search_placeholder_customer')}
            isScrolled={isScrolled}
          />
        </div>
        
        {query && (
          <ListingToolbar 
            resultCount={filtered.length}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onSortClick={() => setFilterDrawerOpen(true)}
            onFilterClick={() => setFilterDrawerOpen(true)}
            className="border-b border-border-subtle/30"
          />
        )}
      </div>

      <ProductFilterDrawer 
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        activeFilters={activeFilters}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
        mode={isPartner ? 'partner' : 'customer'}
      />

      <div className="mt-4">
        {/* Initial View: Trends & Recents */}
        {!query && (
          <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Recent Searches */}
            <div className="space-y-3 md:space-y-4">
              <SectionHeader 
                title={t('search_recent')} 
                withBar
                iconColor={accentColor}
                action={{
                  label: t('search_clear'),
                  onClick: () => {}
                }}
              />
              <div className="flex flex-wrap gap-2 px-1">
                {recentSearches.map((item, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={item}
                    onClick={() => setQuery(item)}
                    className="rounded-xl px-4 py-2 border border-border-subtle bg-white cursor-pointer shadow-sm active:scale-95 transition-all hover:border-customer-primary/30"
                  >
                    <LabelText>{item}</LabelText>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Trending */}
            <div className="space-y-3 md:space-y-4">
               <SectionHeader 
                 title={t('search_trending')}
                 icon={Sparkles}
                 iconPosition="right"
                 iconColor={accentColor}
                 withBar
               />
               <ProductGrid>
                 {products.slice(0, 4).map((p) => (
                   <div key={p.id} className="relative group">
                     <ProductCard product={p} mode={isPartner ? 'partner' : 'customer'} />
                   </div>
                 ))}
               </ProductGrid>
            </div>
          </div>
        )}

        {/* Search Results */}
        {query && (
          <div className="pb-16 md:pb-24">
            {isLoading ? (
              <div className="space-y-4 mt-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-28 bg-white/50 animate-pulse rounded-2xl" />
                ))}
              </div>
            ) : filtered.length > 0 ? (
              <div className="mt-4">
                {viewMode === 'grid' ? (
                  <ProductGrid>
                    {filtered.map(p => (
                      <ProductCard 
                        key={p.id} 
                        product={p} 
                        mode={isPartner ? 'partner' : 'customer'} 
                      />
                    ))}
                  </ProductGrid>
                ) : (
                  <div className="bg-surface rounded-2xl overflow-hidden shadow-sm border border-border-subtle">
                    {filtered.map(p => (
                      <ProductListItem 
                        key={p.id} 
                        product={p} 
                        mode={isPartner ? 'partner' : 'customer'} 
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-bg-soft rounded-[2rem] border border-dashed border-border-strong/30 p-10 flex flex-col items-center justify-center text-center space-y-3 mt-8">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                  <Search size={28} className="text-text-disabled" strokeWidth={1.5} />
                </div>
                <div>
                  <SectionTitle size="sm" weight={800} className="text-text-primary tracking-tight m-0">{t('search_no_results')}</SectionTitle>
                  <CaptionText className="text-text-disabled mt-1 font-medium italic opacity-60">{t('search_try_again')}</CaptionText>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </PageContainer>
  );
};

