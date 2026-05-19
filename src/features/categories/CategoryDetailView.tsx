import React from 'react';
import { useParams, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'motion/react';
import { Filter, ArrowLeft, Search, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import { MobileLargeHeader } from '../../components/header/MobileLargeHeader';
import { productService } from '../../services/product.service';
import { ProductGrid } from '../../components/product/ProductGrid';
import { ProductCard } from '../../components/product/ProductCard';
import { ProductListItem } from '../../components/product/ProductListItem';
import { ProductSkeleton } from '../../components/ui/Skeleton';
import { PageContainer } from '../../components/layout';
import { Text, Heading, CaptionText } from '../../components/ui/Typography';
import { IconButton, Input } from '../../components/ui';
import { cn } from '../../lib/utils';
import { useAppMode } from '../../hooks/useAppMode';

import { useTranslation } from '../../lib/i18n';
import { SearchWithFilter } from '../../components/search/SearchWithFilter';
import { ProductFilterDrawer } from '../../components/search/ProductFilterDrawer';

export const CategoryDetailView = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { t, language } = useTranslation();
  const { mode: appMode } = useAppMode();
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');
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

  // Sync state to URL
  const handleApplyFilters = (filters: any) => {
    setActiveFilters(filters);
    const newParams = new URLSearchParams(searchParams);
    
    // Always set sort if it exists or default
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

  const categoryProducts = React.useMemo(() => {
    let result = category === 'all' ? [...products] : products.filter(p => p.category === category);
    
    // Search filtering
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(term) || 
        (p.brand && p.brand.toLowerCase().includes(term))
      );
    }

    // Filter logic
    if (activeFilters.brand) {
      result = result.filter(p => p.brand === activeFilters.brand);
    }
    if (activeFilters.minPrice) {
      result = result.filter(p => p.price >= Number(activeFilters.minPrice));
    }
    if (activeFilters.maxPrice) {
      result = result.filter(p => p.price <= Number(activeFilters.maxPrice));
    }
    
    // Sort logic
    if (activeFilters.sort === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (activeFilters.sort === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (activeFilters.sort === 'commission') {
      result.sort((a, b) => (b.commissionRate || 0) - (a.commissionRate || 0));
    } else if (activeFilters.sort === 'newest') {
      result = [...result].reverse();
    }
    
    return result;
  }, [products, category, searchTerm, activeFilters]);

  const displayTitle = category === 'all' 
    ? (language === 'vi' ? 'Tất cả sản phẩm' : 'All Products')
    : (category || (language === 'vi' ? 'Danh mục' : 'Category'));

  // Count active filters excluding sort if it's default
  const activeFilterCount = Object.entries(activeFilters).filter(([key, value]) => {
    if (key === 'sort') return value !== 'newest';
    return value !== undefined && value !== '';
  }).length;

  return (
    <PageContainer
      variant="mobile"
      headerVariant="large"
      withHeaderOffset
      withBottomTabs
      className="space-y-0 pt-0 bg-transparent"
    >
      <MobileLargeHeader 
        title={displayTitle}
        mode={appMode === 'partner' ? 'partner' : 'customer'}
        isScrolled={isScrolled}
        leftSlot={
          <IconButton 
            icon={<ArrowLeft size={isScrolled ? 18 : 22} />} 
            variant="ghost" 
            onClick={() => navigate(-1)}
            label={language === 'vi' ? 'Quay lại' : 'Back'}
            className={cn(
              "transition-all",
              isScrolled ? "p-1" : "p-2"
            )}
          />
        }
      />

      {/* Control Area: Search + Filter - Fixed Spacing */}
      <div className="mt-3 mb-4">
        <SearchWithFilter 
          value={searchTerm}
          onChange={setSearchTerm}
          onFilterClick={() => setFilterDrawerOpen(true)}
          activeFilterCount={activeFilterCount}
          placeholder={language === 'vi' ? 'Tìm sản phẩm...' : 'Search products...'}
        />
      </div>

      <ProductFilterDrawer 
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
        activeFilters={activeFilters}
        mode={appMode === 'partner' ? 'partner' : 'customer'}
      />

      {/* Content - 12px from search area */}
      <div className="pb-24">
        {isLoading ? (
          <ProductGrid>
            {[...Array(6)].map((_, i) => <ProductSkeleton key={i} />)}
          </ProductGrid>
        ) : categoryProducts.length > 0 ? (
          viewMode === 'grid' ? (
            <ProductGrid className="justify-start">
              {categoryProducts.map(p => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  mode={appMode === 'partner' ? 'partner' : 'customer'} 
                />
              ))}
            </ProductGrid>
          ) : (
            <div className="flex flex-col gap-3">
              {categoryProducts.map(p => (
                <ProductListItem 
                  key={p.id} 
                  product={p} 
                  mode={appMode === 'partner' ? 'partner' : 'customer'} 
                />
              ))}
            </div>
          )
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-bg-soft rounded-full flex items-center justify-center mb-4 text-text-disabled">
               <Search size={32} />
            </div>
            <Heading level={3} className="text-lg font-bold">{language === 'vi' ? 'Không tìm thấy sản phẩm' : 'No products found'}</Heading>
            <CaptionText>{language === 'vi' ? 'Thử chọn danh mục khác nhé' : 'Try another category'}</CaptionText>
          </div>
        )}
      </div>
    </PageContainer>
  );
};
