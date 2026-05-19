import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../../lib/utils';
import { SafeAreaView } from '../../layout';

interface StickyProductCTAProps {
  children: React.ReactNode;
  className?: string;
  isStatic?: boolean;
}

export const StickyProductCTA = ({ children, className, isStatic }: StickyProductCTAProps) => {
  return (
    <div className={cn(
      isStatic 
        ? "relative bg-white/80 backdrop-blur-xl border-t border-border-subtle/50"
        : "fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-border-subtle/50",
      className
    )}>
      <SafeAreaView edges={['bottom']}>
        <div className="px-5 py-4 flex items-center gap-4">
          {children}
        </div>
      </SafeAreaView>
    </div>
  );
};
