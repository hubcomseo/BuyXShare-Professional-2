import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { Heading, Text } from '../ui/Typography';
import { Button, Select, RangeSlider } from '../ui';
import { useTranslation } from '../../lib/i18n';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
  onReset: () => void;
  activeFilters: any;
  mode: 'customer' | 'partner';
}

export const ProductFilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  onClose,
  onApply,
  onReset,
  activeFilters,
  mode
}) => {
  const { t } = useTranslation();
  
  // Internal state for draft filters
  const [draftFilters, setDraftFilters] = React.useState(activeFilters);

  React.useEffect(() => {
    if (isOpen) {
      setDraftFilters(activeFilters);
    }
  }, [isOpen, activeFilters]);

  const handleApply = () => {
    onApply(draftFilters);
    onClose();
  };

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
  };

  const sortOptions = mode === 'customer' 
    ? [
        { id: 'newest', label: t?.('sort_newest' as any) || 'Mới nhất' },
        { id: 'price-low', label: t?.('sort_price_low' as any) || 'Giá: Thấp đến Cao' },
        { id: 'price-high', label: t?.('sort_price_high' as any) || 'Giá: Cao đến Thấp' },
        { id: 'best-selling', label: t?.('sort_best_selling' as any) || 'Bán chạy' },
        { id: 'sale', label: t?.('sort_sale' as any) || 'Đang giảm giá' },
      ]
    : [
        { id: 'commission', label: t?.('sort_high_commission' as any) || 'Hoa hồng cao' },
        { id: 'earning', label: t?.('sort_high_earning' as any) || 'Thu nhập tốt nhất' },
        { id: 'newest', label: t?.('sort_newest' as any) || 'Mới nhất' },
        { id: 'price-low', label: t?.('sort_price_low' as any) || 'Giá thấp' },
        { id: 'price-high' as any, label: t?.('sort_price_high' as any) || 'Giá cao' },
      ];

  const brands = ['Nike', 'Adidas', 'Jordan', 'New Balance', 'Puma', 'Vans'];

  const themeColor = mode === 'partner' ? 'text-partner-primary' : 'text-primary';
  const themeBg = mode === 'partner' ? 'bg-partner-primary' : 'bg-primary';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed top-0 right-0 h-full w-[88%] max-w-[360px] bg-white z-[101] flex flex-col rounded-l-[24px] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-10 pb-4 border-b border-border-subtle bg-white">
              <Heading level={2} className="text-xl font-bold">{t?.('filter_title' as any) || 'Bộ lọc'}</Heading>
              <button 
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-bg-soft text-text-muted hover:text-text-primary transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8 no-scrollbar scroll-smooth">
              {/* Sort Section */}
              <FilterSection title={t?.('filter_sort' as any) || 'Sắp xếp'}>
                <Select 
                  options={sortOptions}
                  value={draftFilters.sort}
                  onChange={(val) => setDraftFilters({...draftFilters, sort: val})}
                  placeholder={t?.('filter_sort_placeholder' as any) || "Mặc định"}
                />
              </FilterSection>

              {/* Price Slider Section */}
              <FilterSection title={t?.('filter_price' as any) || 'Mức giá'}>
                <div className="px-1 pt-2 space-y-6">
                  <RangeSlider 
                    min={0}
                    max={5000000}
                    step={100000}
                    value={[
                      Number(draftFilters.minPrice) || 0,
                      Number(draftFilters.maxPrice) || 5000000
                    ]}
                    onChange={([min, max]) => setDraftFilters({
                      ...draftFilters,
                      minPrice: String(min),
                      maxPrice: String(max)
                    })}
                  />
                  <div className="flex items-center justify-between text-xs font-mono text-text-muted">
                    <div className="px-2 py-1 bg-bg-soft rounded-lg">
                      {formatPrice(Number(draftFilters.minPrice) || 0)}
                    </div>
                    <div className="h-[1px] w-4 bg-border-subtle" />
                    <div className="px-2 py-1 bg-bg-soft rounded-lg text-right">
                      {formatPrice(Number(draftFilters.maxPrice) || 5000000)}
                    </div>
                  </div>
                </div>
              </FilterSection>

              {/* Brand Section */}
              <FilterSection title={t?.('filter_brand' as any) || 'Thương hiệu'}>
                <div className="flex flex-wrap gap-2">
                  {brands.map((brand) => (
                    <FilterChip 
                      key={brand}
                      label={brand}
                      isSelected={draftFilters.brand === brand}
                      onClick={() => setDraftFilters({...draftFilters, brand: draftFilters.brand === brand ? undefined : brand})}
                      theme={mode}
                    />
                  ))}
                </div>
              </FilterSection>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-border-subtle bg-white pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
               <div className="flex gap-3">
                  <Button 
                    variant="ghost" 
                    className="w-12 h-12 flex-shrink-0 bg-bg-soft border-transparent hover:bg-bg-soft/80 text-text-primary px-0 flex items-center justify-center"
                    onClick={() => {
                      const reset = { sort: 'newest' };
                      setDraftFilters(reset);
                      onReset();
                    }}
                  >
                    <RotateCcw size={18} className="opacity-70" />
                  </Button>
                  <Button 
                    className={cn(
                      "flex-1 h-12 shadow-lg shadow-primary/10 font-bold",
                      themeBg,
                      "hover:opacity-90"
                    )}
                    onClick={handleApply}
                  >
                    {t?.('filter_apply' as any) || 'Áp dụng'}
                  </Button>
               </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const FilterSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-4">
    <Text weight={700} className="text-[11px] uppercase tracking-[0.1em] text-text-muted/60">{title}</Text>
    {children}
  </div>
);

const FilterChip: React.FC<{ label: string; isSelected: boolean; onClick: () => void; theme: 'customer' | 'partner' }> = ({ 
  label, 
  isSelected, 
  onClick,
  theme
}) => {
  const selectedClass = theme === 'partner' 
    ? "bg-partner-primary/5 border-partner-primary text-partner-primary"
    : "bg-primary/5 border-primary text-primary";

  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2.5 rounded-xl text-sm font-medium transition-all border",
        isSelected 
          ? cn("border-[1.5px] shadow-sm", selectedClass)
          : "bg-white border-border-subtle text-text-primary hover:border-text-muted/30"
      )}
    >
      {label}
    </button>
  );
};

