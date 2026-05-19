import React from 'react';
import { Search, TrendingUp, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { IconButton } from './IconButton';
import { useAppMode } from '../../hooks/useAppMode';
import { Input } from './Input';

interface SearchInputProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onClear?: () => void;
  onClick?: () => void;
  onTrendingClick?: () => void;
  placeholder?: string;
  readOnly?: boolean;
  className?: string;
  isScrolled?: boolean;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  onFocus,
  onBlur,
  onClear,
  onClick,
  onTrendingClick,
  placeholder,
  readOnly = false,
  className,
  isScrolled = false
}) => {
  const { isPartner } = useAppMode();
  const accentColor = isPartner ? 'text-partner-primary' : 'text-customer-primary';
  const groupRef = React.useRef<HTMLDivElement>(null);

  return (
    <div className={cn("relative group", className)} ref={groupRef}>
      <Input
        type="text"
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        onClick={onClick}
        readOnly={readOnly}
        placeholder={placeholder}
        className={cn(
          "h-11 pl-10 pr-10 transition-all duration-500",
          !isScrolled && "shadow-[0_4px_20px_rgb(0,0,0,0.04)]",
          isScrolled && "bg-bg-soft/70"
        )}
        leftIcon={
          <Search 
            size={22} 
            strokeWidth={2} 
            className="text-text-muted/60 transition-colors group-focus-within:text-customer-primary" 
          />
        }
        rightIcon={
          <div className="flex items-center gap-1">
             {value && onClear && (
               <IconButton 
                 icon={<X size={20} strokeWidth={2} />} 
                 onClick={onClear} 
                 variant="ghost" 
                 size="sm"
                 className="text-text-disabled hover:text-text-primary bg-bg-soft rounded-xl w-8 h-8"
                 label="Clear search"
               />
             )}
             {onTrendingClick && (
               <>
                 <div className="w-px h-6 bg-border-subtle mx-1" />
                 <IconButton 
                   icon={<TrendingUp size={22} strokeWidth={2} />} 
                   variant="ghost" 
                   size="sm" 
                   onClick={onTrendingClick}
                   className="text-text-muted h-10 w-10 hover:bg-bg-soft rounded-xl"
                   label="Trending"
                 />
               </>
             )}
          </div>
        }
      />
    </div>
  );
};
