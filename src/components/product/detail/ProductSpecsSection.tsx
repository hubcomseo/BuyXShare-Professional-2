import React, { useState } from 'react';
import { SectionTitle, BodyText, LabelText } from '../../ui/Typography';
import { cn } from '../../../lib/utils';
import { ChevronDown } from 'lucide-react';

interface ProductSpecsSectionProps {
  specs: Record<string, string>;
  className?: string;
  title?: string;
}

export const ProductSpecsSection = ({ 
  specs, 
  className,
  title = "Thông số kỹ thuật"
}: ProductSpecsSectionProps) => {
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
        <div className="overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 pb-4">
          <div className="divide-y divide-border-subtle/40">
            {Object.entries(specs).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center py-3 px-1 transition-colors">
                <LabelText weight={600} className="text-text-disabled uppercase tracking-widest">
                  {key}
                </LabelText>
                <BodyText weight={700} className="text-text-primary">
                  {value}
                </BodyText>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
