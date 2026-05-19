import React, { useState } from 'react';
import { SectionTitle, BodyText } from '../../ui/Typography';
import { cn } from '../../../lib/utils';
import { ChevronDown } from 'lucide-react';

interface ProductDescriptionSectionProps {
  description: string;
  className?: string;
  title?: string;
}

export const ProductDescriptionSection = ({ 
  description, 
  className,
  title = "Mô tả sản phẩm"
}: ProductDescriptionSectionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={cn("border-b border-border-subtle", className)}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4"
      >
        <div className="flex items-center gap-2">
          <SectionTitle size="md" className="m-0 capitalize">{title}</SectionTitle>
        </div>
        <ChevronDown 
          size={20} 
          className={cn("text-text-secondary transition-transform duration-200", isOpen && "rotate-180")} 
        />
      </button>
      
      {isOpen && (
        <div className="px-1 pb-5 pt-1 animate-in fade-in slide-in-from-top-2 duration-200">
          <BodyText size="lg" className="whitespace-pre-line">
            {description}
          </BodyText>
        </div>
      )}
    </div>
  );
};
