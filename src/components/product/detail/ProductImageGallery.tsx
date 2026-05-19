import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { IconButton } from '../../ui';

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
}

export const ProductImageGallery = ({ images, productName }: ProductImageGalleryProps) => {
  const [activeImage, setActiveImage] = React.useState(0);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollLeft = e.currentTarget.scrollLeft;
    const width = e.currentTarget.offsetWidth;
    if (width > 0) {
      const index = Math.round(scrollLeft / width);
      if (index !== activeImage) {
        setActiveImage(index);
      }
    }
  };

  const scrollToImage = (index: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: index * scrollRef.current.offsetWidth,
        behavior: 'smooth'
      });
    }
  };

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square w-full bg-bg-soft flex items-center justify-center">
        <div className="text-text-disabled italic text-sm">No image available</div>
      </div>
    );
  }

  return (
    <div className="relative group overflow-hidden bg-white">
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="aspect-square w-full overflow-x-auto snap-x snap-mandatory scrollbar-hide flex scroll-smooth relative"
      >
        {images.map((img, i) => (
          <div key={i} className="min-w-full h-full snap-center relative">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: activeImage === i ? 1 : 0.6,
                scale: activeImage === i ? 1 : 0.98
              }}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <img 
                src={img} 
                className="w-full h-full object-cover" 
                alt={`${productName} ${i + 1}`} 
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        ))}
      </div>

      {/* Slider Controls */}
      {images.length > 1 && (
        <>
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-3 pointer-events-none z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <IconButton
              onClick={() => scrollToImage(Math.max(0, activeImage - 1))}
              icon={<ChevronLeft size={20} />}
              variant="ghost"
              size="sm"
              label="Previous"
              className={cn(
                'pointer-events-auto rounded-full bg-white/80 backdrop-blur-md border border-white/20 text-text-primary shadow-sm active:scale-95 transition-all',
                activeImage === 0 ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'
              )}
            />
            <IconButton
              onClick={() => scrollToImage(Math.min(images.length - 1, activeImage + 1))}
              icon={<ChevronRight size={20} />}
              variant="ghost"
              size="sm"
              label="Next"
              className={cn(
                'pointer-events-auto rounded-full bg-white/80 backdrop-blur-md border border-white/20 text-text-primary shadow-sm active:scale-95 transition-all',
                activeImage === images.length - 1 ? 'opacity-0 -translate-x-4' : 'opacity-100 translate-x-0'
              )}
            />
          </div>
          
          {/* Pagination dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center justify-center gap-1.5 z-20 bg-black/10 px-2.5 py-1.5 rounded-full backdrop-blur-md border border-white/5 h-4">
            {images.map((_, i) => (
              <motion.button 
                key={i} 
                onClick={() => scrollToImage(i)}
                animate={{ 
                  width: activeImage === i ? 16 : 6,
                  height: 6,
                  backgroundColor: activeImage === i ? '#FFFFFF' : 'rgba(255, 255, 255, 0.4)'
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="rounded-full"
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
