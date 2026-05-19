import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface ProductQuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  className?: string;
}

export const ProductQuantitySelector = ({ 
  value, 
  onChange, 
  max = 10,
  className 
}: ProductQuantitySelectorProps) => {
  return (
    <div className={cn("inline-flex items-center justify-between bg-bg-soft rounded-full border border-border-subtle overflow-hidden h-9 w-[110px] shadow-sm", className)}>
      <button
        onClick={(e) => { e.stopPropagation(); onChange(Math.max(1, value - 1)); }}
        disabled={value <= 1}
        className="w-9 h-full flex items-center justify-center text-text-primary hover:bg-black/5 active:bg-black/10 transition-colors disabled:opacity-30"
      >
        <Minus size={20} strokeWidth={2} />
      </button>
      
      <div className="flex-1 text-center font-bold text-[13px] tabular-nums text-text-primary">
        {value}
      </div>
      
      <button
        onClick={(e) => { e.stopPropagation(); onChange(Math.min(max, value + 1)); }}
        disabled={value >= max}
        className="w-9 h-full flex items-center justify-center text-text-primary hover:bg-black/5 active:bg-black/10 transition-colors disabled:opacity-30"
      >
        <Plus size={20} strokeWidth={2} />
      </button>
    </div>
  );
};
