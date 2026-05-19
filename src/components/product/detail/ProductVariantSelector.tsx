import React from 'react';
import { CaptionText, LabelText } from '../../ui/Typography';
import { cn } from '../../../lib/utils';

interface ProductVariantSelectorProps {
  label: string;
  options: string[];
  selectedOption?: string;
  onSelect: (option: string) => void;
  disabledOptions?: string[];
  variant?: 'default' | 'compact';
  hideLabel?: boolean;
  className?: string;
}

export const ProductVariantSelector = ({ 
  label, 
  options, 
  selectedOption, 
  onSelect,
  disabledOptions = [],
  variant = 'default',
  hideLabel = false,
  className 
}: ProductVariantSelectorProps) => {
  const isCompact = variant === 'compact';

  return (
    <div className={cn(isCompact ? "space-y-2" : "space-y-2", className)}>
      {!hideLabel && (
        <div className="flex items-center justify-between px-1">
          <LabelText weight={700} className="text-[13px] text-text-primary">
            {label}
          </LabelText>
          {selectedOption && !isCompact && (
            <CaptionText weight={800} color="primary" className="text-[12px]">
              {selectedOption}
            </CaptionText>
          )}
        </div>
      )}
      
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isDisabled = disabledOptions.includes(option);
          const isSelected = selectedOption === option;

          return (
            <button
              key={option}
              disabled={isDisabled}
              onClick={() => onSelect(option)}
              className={cn(
                "transition-all font-bold border-2",
                isCompact 
                  ? "px-3 py-1.5 h-[38px] rounded-lg text-[13px] min-w-[56px]" 
                  : "px-4 py-2 h-[40px] rounded-xl text-[14px] min-w-[62px]",
                isSelected 
                  ? "border-customer-primary bg-customer-soft text-customer-primary shadow-sm"
                  : isDisabled
                    ? "border-bg-soft bg-bg-soft text-text-disabled cursor-not-allowed opacity-50"
                    : "border-border-subtle bg-white text-text-secondary hover:border-customer-primary/30"
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};
