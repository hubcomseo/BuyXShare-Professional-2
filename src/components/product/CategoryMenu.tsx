import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'motion/react';
import { 
  ChevronRight, 
  LayoutGrid
} from 'lucide-react';
import { productService } from '../../services/product.service';
import { Text, CaptionText } from '../ui/Typography';
import { cn } from '../../lib/utils';

const CATEGORY_IMAGES: Record<string, string> = {
  'Fashion': '/images/1.jpg',
  'Electronics': '/images/2.jpg',
  'Home': '/images/3.jpg',
  'Beauty': '/images/4.jpg',
  'Sports': '/images/5.jpg',
  'Food': '/images/6.jpg',
  'Gia dụng': '/images/7.jpg',
  'Thời trang': '/images/8.jpg',
  'Sức khỏe': '/images/9.jpg',
  'Làm đẹp': '/images/10.jpg',
  'Beverage': '/images/1.jpg',
  'Footwear': '/images/2.jpg',
  'Outdoor': '/images/3.jpg',
  'Apparel': '/images/4.jpg'
};

const DEFAULT_IMAGE = '/images/5.jpg';

interface CategoryMenuProps {
  className?: string;
}

export const CategoryMenu: React.FC<CategoryMenuProps> = ({ className }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: productService.getProducts
  });

  const categories = React.useMemo(() => {
    const unique = Array.from(new Set(products.map(p => p.category)));
    return unique.slice(0, 8); // Limit to top 8 for the menu
  }, [products]);

  return (
    <div className={className}>
      <div className="flex gap-3 overflow-x-auto no-scrollbar mx-[-1rem] px-4 snap-x snap-mandatory pb-0">
        {categories.map((cat, i) => {
          const isActive = location.pathname.includes(encodeURIComponent(cat));
          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, type: 'spring', stiffness: 100 }}
              onClick={() => navigate(`/app/categories/${encodeURIComponent(cat)}`)}
              className={cn(
                "flex items-center h-[52px] pl-[6px] pr-5 border rounded-[18px] group cursor-pointer active:scale-95 transition-all shrink-0 snap-start",
                isActive 
                  ? "bg-text-primary border-text-primary shadow-[0_10px_25px_-5px_rgba(15,23,42,0.15)]" 
                  : "bg-white border-border-subtle/60 hover:border-customer-primary/30 shadow-[0_4px_12px_rgba(0,0,0,0.03)]"
              )}
            >
              <div className="w-[40px] h-[40px] rounded-[14px] overflow-hidden shrink-0 border border-border-subtle/30 shadow-sm transition-transform group-hover:scale-105">
                 <img 
                  src={CATEGORY_IMAGES[cat] || DEFAULT_IMAGE} 
                  alt={cat}
                  className="w-full h-full object-cover"
                 />
              </div>
              <span 
                className={cn(
                  "text-[13.5px] font-bold whitespace-nowrap transition-colors ml-3 tracking-tight font-heading",
                  isActive ? "text-white uppercase italic" : "text-text-primary group-hover:text-customer-primary"
                )}
              >
                {cat}
              </span>
            </motion.div>
          );
        })}

        {/* View All Chip */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: categories.length * 0.05, type: 'spring', stiffness: 100 }}
          onClick={() => navigate('/app/categories')}
          className={cn(
            "flex items-center h-[52px] pl-[6px] pr-5 border rounded-[18px] group cursor-pointer active:scale-95 transition-all shrink-0 snap-start",
            location.pathname === '/app/categories'
              ? "bg-text-primary border-text-primary shadow-[0_10px_25px_-5px_rgba(15,23,42,0.15)]"
              : "bg-customer-soft/30 border-customer-primary/10 shadow-[0_4px_12px_rgba(0,0,0,0.03)]"
          )}
        >
          <div className="w-[40px] h-[40px] rounded-[14px] bg-customer-primary/10 flex items-center justify-center shrink-0">
            <LayoutGrid size={22} className="text-customer-primary" strokeWidth={2} />
          </div>
          <span 
            className={cn(
               "text-[13.5px] font-bold whitespace-nowrap ml-3 tracking-tight font-heading",
               location.pathname === '/app/categories' ? "text-white uppercase italic" : "text-customer-primary"
            )}
          >
            Tất cả
          </span>
        </motion.div>
      </div>
    </div>
  );
};
