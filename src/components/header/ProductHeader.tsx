import React from 'react';
import { ChevronLeft, Share2, Heart } from 'lucide-react';
import { HeaderActionButton } from './MobileTopBar';
import { Text, ScreenTitle } from '../ui/Typography';
import { useStore } from '../../store';
import { cn } from '../../lib/utils';

export interface ProductHeaderProps {
  title: string;
  brand?: string;
  showBack?: boolean;
  onBack?: () => void;
  onShare?: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
}

export const ProductHeader: React.FC<ProductHeaderProps> = ({
  title,
  brand,
  showBack = true,
  onBack,
  onShare,
  onFavorite,
  isFavorite = false,
}) => {
  const { appMode } = useStore();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={cn(
      "fixed top-0 left-0 right-0 z-[60] transition-all duration-500",
      isScrolled ? "bg-white/78 backdrop-blur-[18px]" : "bg-transparent"
    )}>
      <div className="flex items-center justify-between h-[64px] px-4 pt-[env(safe-area-inset-top)]">
        {/* Left Area */}
        <div className="w-[48px] shrink-0 flex items-center justify-start">
          {showBack && (
            <HeaderActionButton 
              icon={<ChevronLeft size={22} strokeWidth={2.5} />} 
              onClick={onBack} 
              className={cn(
                "transition-all duration-300 w-10 h-10 rounded-2xl", 
                !isScrolled 
                  ? "bg-white/20 backdrop-blur-xl border border-white/20 text-white shadow-xl hover:bg-white/30" 
                  : "bg-bg-soft text-text-primary border border-border-subtle/50"
              )}
            />
          )}
        </div>

        {/* Center Area */}
        <div className={cn(
          "flex-1 min-w-0 flex flex-col items-center justify-center px-4 transition-all duration-500 transform",
          isScrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
        )}>
          <Text 
            variant="h3" 
            weight={800} 
            className="truncate w-full text-center m-0 font-heading italic uppercase tracking-tight pr-1.5"
          >
            {title}
          </Text>
        </div>

        {/* Right Area */}
        <div className="shrink-0 flex items-center justify-end gap-2" style={{ minWidth: '48px' }}>
          {onShare && (
            <HeaderActionButton 
              icon={<Share2 size={22} strokeWidth={2} />} 
              onClick={onShare} 
              className={cn(
                "transition-all duration-300 w-10 h-10 rounded-2xl", 
                !isScrolled 
                  ? "bg-white/20 backdrop-blur-xl border border-white/20 text-white shadow-xl hover:bg-white/30" 
                  : "bg-bg-soft text-text-primary border border-border-subtle/50"
              )}
            />
          )}
          {onFavorite && (
            <HeaderActionButton 
              icon={<Heart size={22} strokeWidth={2} className={isFavorite ? 'fill-rose-500 text-rose-500' : ''} />} 
              onClick={onFavorite} 
              className={cn(
                "transition-all duration-300 w-10 h-10 rounded-2xl", 
                !isScrolled 
                  ? "bg-white/20 backdrop-blur-xl border border-white/20 text-white shadow-xl hover:bg-white/30" 
                  : "bg-bg-soft text-text-primary border border-border-subtle/50"
              )}
            />
          )}
        </div>
      </div>
    </div>
  );
};
