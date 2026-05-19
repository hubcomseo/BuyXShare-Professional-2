import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SelectOption {
  id: string;
  label: string;
}

interface SelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  label?: string;
}

export const Select: React.FC<SelectProps> = ({
  options,
  value,
  onChange,
  placeholder = "Select...",
  className,
  label
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  
  const selectedOption = options.find(opt => opt.id === value);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={cn("relative w-full", className)} ref={containerRef}>
      {label && <label className="block text-xs font-medium text-text-muted mb-1.5 ml-1">{label}</label>}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center justify-between w-full h-11 px-4 py-2 bg-white border border-border-subtle rounded-xl text-sm transition-all",
          "focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary",
          isOpen && "border-primary shadow-sm"
        )}
      >
        <span className={cn(selectedOption ? "text-text-primary" : "text-text-disabled", "truncate mr-2 text-left flex-1")}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown 
          size={22} 
          strokeWidth={2}
          className={cn("text-text-disabled transition-transform duration-200 shrink-0", isOpen && "rotate-180 text-primary")} 
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1.5 py-1.5 bg-white border border-border-subtle rounded-xl shadow-xl z-[10] max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                onChange(option.id);
                setIsOpen(false);
              }}
              className={cn(
                "flex items-center justify-between w-full px-4 py-2.5 text-sm text-left transition-colors",
                option.id === value 
                  ? "bg-bg-soft text-primary font-bold" 
                  : "text-text-primary hover:bg-bg-soft/50"
              )}
            >
              {option.label}
              {option.id === value && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
