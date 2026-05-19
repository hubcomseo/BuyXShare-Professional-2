import React from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { FilterButton } from './FilterButton';

interface SearchWithFilterProps {
  value: string;
  onChange: (value: string) => void;
  onFilterClick: () => void;
  activeFilterCount?: number;
  placeholder?: string;
  className?: string;
}

export const SearchWithFilter: React.FC<SearchWithFilterProps> = ({
  value,
  onChange,
  onFilterClick,
  activeFilterCount = 0,
  placeholder = "Search...",
  className
}) => {
  return (
    <div className={cn("flex items-center gap-2 w-full", className)}>
      <div className="relative flex-1 group">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-disabled group-focus-within:text-primary transition-colors">
          <Search size={22} strokeWidth={2.5} />
        </div>
        
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "w-full h-11 pl-10 pr-10 py-2 rounded-2xl border border-border-subtle bg-white text-sm",
            "focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all",
            "placeholder:text-text-disabled"
          )}
        />

        {value && (
          <button 
            onClick={() => onChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-text-disabled hover:text-text-primary transition-colors"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        )}
      </div>

      <FilterButton activeCount={activeFilterCount} onClick={onFilterClick} />
    </div>
  );
};
