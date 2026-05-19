import React from 'react';
import { ChevronLeft, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { IconButton } from '../../ui/IconButton';
import { Heading, Text, CaptionText } from '../../ui/Typography';
import { cn } from '../../../lib/utils';

interface ProductDetailHeaderProps {
  title: string;
  brand?: string;
  onBack?: () => void;
  onShare?: () => void;
  className?: string;
}

export const ProductDetailHeader = ({ 
  title, 
  brand, 
  onBack, 
  onShare,
  className 
}: ProductDetailHeaderProps) => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  return (
    <div className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 pt-[env(safe-area-inset-top)]",
      isScrolled 
        ? "bg-white/80 backdrop-blur-xl border-b border-border-subtle/50" 
        : "bg-transparent",
      className
    )}>
      <div className="h-14 px-4 flex items-center justify-between gap-4">
        <IconButton
          icon={<ChevronLeft size={24} />}
          variant="ghost"
          size="sm"
          onClick={handleBack}
          label="Quay lại"
          className={cn(
            "rounded-xl transition-all duration-300",
            isScrolled 
              ? "bg-bg-soft text-text-primary" 
              : "bg-black/20 backdrop-blur-md text-white border-white/10 hover:bg-black/30"
          )}
        />
        
        <div className={cn(
          "flex-1 min-w-0 transition-all duration-500",
          isScrolled ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        )}>
          {brand && (
            <CaptionText weight={800} className="uppercase tracking-widest text-text-disabled leading-none block mb-0.5">
              {brand}
            </CaptionText>
          )}
          <Text variant="title-sm" weight={900} italic className="truncate leading-none uppercase">
            {title}
          </Text>
        </div>

        <IconButton
          icon={<Share2 size={20} />}
          variant="ghost"
          size="sm"
          onClick={onShare}
          label="Chia sẻ"
          className={cn(
            "rounded-xl transition-all duration-300",
            isScrolled 
              ? "bg-bg-soft text-text-primary" 
              : "bg-black/20 backdrop-blur-md text-white border-white/10 hover:bg-black/30"
          )}
        />
      </div>
    </div>
  );
};
