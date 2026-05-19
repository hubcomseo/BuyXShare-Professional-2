import React from 'react';
import { cn } from '../../lib/utils';
import { SectionHeader } from './SectionHeader';

interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  title?: string;
  description?: string;
  icon?: any;
  iconColor?: string;
  iconPosition?: 'left' | 'right';
  withBar?: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
  headerClassName?: string;
  noPadding?: boolean;
}

export const Section: React.FC<SectionProps> = ({
  children,
  title,
  description,
  icon,
  iconColor,
  iconPosition,
  withBar,
  action,
  headerClassName,
  noPadding = false,
  className,
  ...props
}) => {
  return (
    <section className={cn(noPadding ? "" : "py-1.5 md:py-2", className)} {...props}>
      {(title || description || action) && (
        <SectionHeader 
          title={title!} 
          description={description} 
          icon={icon}
          iconColor={iconColor}
          iconPosition={iconPosition}
          withBar={withBar}
          action={action} 
          className={headerClassName} 
        />
      )}
      {children}
    </section>
  );
};
