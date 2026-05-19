import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { cn } from '../../lib/utils';

interface FilterButtonProps {
  activeCount?: number;
  onClick: () => void;
  className?: string;
}

export const FilterButton: React.FC<FilterButtonProps> = ({ 
  activeCount = 0, 
  onClick, 
  className 
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative w-11 h-11 flex items-center justify-center rounded-2xl transition-all active:scale-95",
        "bg-white border border-border-subtle shadow-sm hover:border-primary/30",
        className
      )}
    >
      <SlidersHorizontal size={20} className={activeCount > 0 ? "text-primary" : "text-text-primary"} />
      
      {activeCount > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-in zoom-in duration-200">
          {activeCount}
        </span>
      )}
    </button>
  );
};
