import React from 'react';
import { Heart, Star } from 'lucide-react';
import { Eyebrow, ScreenTitle, CaptionText, Text } from '../../ui/Typography';
import { IconButton } from '../../ui/IconButton';
import { cn } from '../../../lib/utils';

interface ProductNamePointRowProps {
  brand: string;
  id: string;
  name: string;
  rating?: number;
  reviewCount?: number;
  className?: string;
  mode?: 'customer' | 'partner';
  isLiked?: boolean;
  onLikeToggle?: () => void;
  onRatingClick?: () => void;
}

export const ProductNamePointRow = ({ 
  brand, 
  id,
  name, 
  rating = 4.9,
  reviewCount = 420,
  className,
  mode = 'customer',
  isLiked = false,
  onLikeToggle,
  onRatingClick
}: ProductNamePointRowProps) => {
  return (
    <div className={cn("space-y-1.5", className)}>
      {/* 1. Brand / ID */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eyebrow 
            color={mode === 'partner' ? 'partner' : 'customer'} 
            weight={800}
            className="opacity-70"
          >
            {brand}
          </Eyebrow>
          <div className="w-px h-2.5 bg-border-subtle" />
          <CaptionText color="disabled" weight={700} className="tracking-widest uppercase opacity-60">
            ID:{id.substring(0, 8).toUpperCase()}
          </CaptionText>
        </div>
      </div>
      
      {/* 2. Product Name Large & Like */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5 flex-1">
          <Text 
            variant="display"
            color="dark" 
            className="line-clamp-2"
          >
            {name}
          </Text>

          {/* Rating under product name */}
          <button 
            onClick={onRatingClick}
            className="flex items-center gap-1.5 mt-1 focus:outline-none hover:opacity-80 active:scale-95 transition-all w-fit"
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className={cn("fill-amber-400 text-amber-400", i === 4 && "opacity-30")} />
              ))}
            </div>
            <Text variant="body-md" weight={900} color="dark" className="ml-1">{rating}</Text>
            <div className="w-1 h-1 rounded-full bg-border-subtle mx-1" />
            <CaptionText weight={700} className="uppercase tracking-wider underline underline-offset-2">({reviewCount} đánh giá)</CaptionText>
          </button>
        </div>

        {/* Like */}
        <div className="flex flex-col items-end pt-1">
          <IconButton
            icon={<Heart size={22} className={cn(isLiked && "fill-customer-primary text-customer-primary")} />}
            variant="ghost"
            size="sm"
            label="Like product"
            onClick={onLikeToggle}
            className={cn(
              "rounded-full w-10 h-10 transition-colors",
              isLiked ? "bg-customer-soft/50" : "bg-bg-soft"
            )}
          />
        </div>
      </div>
    </div>
  );
};
