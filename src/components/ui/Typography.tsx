import React from 'react';

/**
 * BuyXShare Typography System
 * Standardized tokens and components to ensure visual consistency.
 */

export type TypographyVariant = 
  | 'h1'
  | 'h2'
  | 'h3'
  | 'title-sm'
  | 'body-lg'
  | 'body-md'
  | 'body-sm'
  | 'label'
  | 'caption'
  | 'button'
  | 'metric'
  | 'metric-sm'
  | 'price-lg'
  | 'price'
  | 'price-sm'
  | 'price-xs'
  | 'code'
  | 'eyebrow'
  | 'section-accent'
  | 'promo-title'
  | 'display';

export type TypographyColor = 
  | 'dark'
  | 'medium'
  | 'muted'
  | 'disabled'
  | 'primary'
  | 'customer'
  | 'partner'
  | 'buy'
  | 'sale'
  | 'reward'
  | 'error'
  | 'warning'
  | 'success'
  | 'white'
  | 'inherit';

export interface TextProps {
  variant?: TypographyVariant;
  color?: TypographyColor;
  weight?: 400 | 500 | 600 | 700 | 800 | 900;
  level?: number;
  align?: 'left' | 'center' | 'right';
  truncate?: boolean;
  numberOfLines?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  as?: React.ElementType;
  uppercase?: boolean;
  italic?: boolean;
}

const variantStyles: Record<TypographyVariant, string> = {
  'h1': 'font-heading text-[20px] leading-[1.2] italic font-bold tracking-tighter',
  'h2': 'font-heading text-[16px] leading-[1.3] italic font-bold tracking-tighter',
  'h3': 'font-heading text-[14px] leading-[1.3] italic font-bold tracking-tighter',

  'title-sm': 'font-heading text-[12.5px] leading-[1.3] italic font-bold uppercase tracking-wider',
  'body-lg': 'font-sans text-[14px] leading-[1.5] tracking-tight',
  'body-md': 'font-sans text-[12px] leading-[1.5] tracking-tight',
  'body-sm': 'font-sans text-[11px] leading-[1.5] tracking-tight',

  'label': 'font-sans text-[10.5px] leading-[1.4] tracking-tight',
  'caption': 'font-sans text-[9.5px] leading-[1.4] tracking-tight',

  'button': 'font-sans text-[12.5px] leading-normal font-bold italic tracking-tight',

  'metric': 'font-heading text-[26px] leading-tight font-bold italic tracking-tighter',
  'metric-sm': 'font-heading text-[18px] leading-tight font-bold italic tracking-tighter',

  'price-lg': 'font-heading text-[24px] leading-tight font-bold italic tracking-tighter',
  'price': 'font-heading text-[17px] leading-tight font-bold italic tracking-tighter',
  'price-sm': 'font-heading text-[15.5px] leading-tight font-bold italic tracking-tighter',
  'price-xs': 'font-heading text-[13.5px] leading-tight font-bold italic tracking-tighter',

  'code': 'font-mono text-[11px] leading-[1.5] tracking-tight',

  'eyebrow': 'font-heading text-[9.5px] leading-tight uppercase italic font-bold tracking-[0.1em]',
  'section-accent': 'font-heading text-[12.5px] leading-tight uppercase italic font-bold tracking-[0.05em]',
  'promo-title': 'font-heading text-[15.5px] leading-tight uppercase italic font-bold tracking-tight',
  'display': 'font-heading text-[22px] leading-[1.2] font-bold italic tracking-tighter',
};

const colorStyles: Record<TypographyColor, string> = {
  dark: 'text-text-primary',
  medium: 'text-text-secondary',
  muted: 'text-text-muted',
  disabled: 'text-text-disabled',
  primary: 'text-primary',
  customer: 'text-customer-text',
  partner: 'text-partner-text',
  buy: 'text-buy-primary',
  sale: 'text-sale-text',
  reward: 'text-reward-text',
  error: 'text-error',
  warning: 'text-warning',
  success: 'text-success',
  white: 'text-text-inverse',
  inherit: '',
};

const weightStyles = {
  400: 'font-normal',
  500: 'font-medium',
  600: 'font-semibold',
  700: 'font-bold',
  800: 'font-extrabold',
  900: 'font-black',
};

/**
 * AppText - Core typography component
 * Renamed from Text internally to prevent collisions with the native browser Text object
 */
export const AppText: React.FC<TextProps> = ({
  variant = 'body-md',
  color = 'inherit',
  weight,
  align = 'left',
  truncate = false,
  numberOfLines,
  className = '',
  style: externalStyle,
  children,
  as: Component = 'p',
  uppercase = false,
  italic = false,
}) => {
  const styles = [
    variantStyles[variant],
    color !== 'inherit' ? colorStyles[color] : '',
    weight ? weightStyles[weight] : '',
    align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : '',
    truncate ? 'truncate' : '',
    uppercase ? 'uppercase' : '',
    italic ? 'italic' : '',
    className,
  ].filter(Boolean).join(' ');

  const internalStyle: React.CSSProperties = numberOfLines ? {
    display: '-webkit-box',
    WebkitLineClamp: numberOfLines,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  } : {};

  return (
    <Component className={styles} style={{ ...internalStyle, ...externalStyle }}>
      {children}
    </Component>
  );
};

// Also export as Text for backward compatibility
export const Text = AppText;

// Specialized Components
export const ScreenTitle: React.FC<TextProps> = (props) => (
  <AppText as="h1" variant="h1" color="dark" {...props} />
);

export const SectionTitle: React.FC<TextProps & { size?: 'lg' | 'md' | 'sm' }> = ({ size = 'lg', ...props }) => {
  const variant = size === 'lg' ? 'h2' : size === 'md' ? 'h3' : 'title-sm';
  return <AppText as="h2" variant={variant} color="dark" {...props} />;
};

export const CardTitle: React.FC<TextProps & { size?: 'md' | 'sm' }> = ({ size = 'md', ...props }) => {
  const variant = size === 'md' ? 'h3' : 'title-sm';
  return <AppText as="h3" variant={variant} color="dark" {...props} />;
};

export const Heading: React.FC<TextProps> = (props) => (
  <AppText as="h2" variant="h2" color="dark" {...props} />
);

export const BodyText: React.FC<TextProps & { size?: 'lg' | 'md' | 'sm' }> = ({ size = 'md', ...props }) => (
  <AppText variant={size === 'lg' ? 'body-lg' : size === 'md' ? 'body-md' : 'body-sm'} color="medium" {...props} />
);

export const HelperText: React.FC<TextProps> = (props) => (
  <AppText variant="body-sm" color="muted" {...props} />
);

export const LabelText: React.FC<TextProps> = (props) => (
  <AppText variant="label" color="muted" {...props} />
);

export const CaptionText: React.FC<TextProps> = (props) => (
  <AppText variant="caption" color="muted" {...props} />
);

export const MetricText: React.FC<TextProps & { size?: 'lg' | 'md' | 'sm' | 'xs' }> = ({ size = 'lg', ...props }) => {
  const variant = size === 'lg' ? 'metric' : size === 'md' ? 'metric-sm' : size === 'sm' ? 'price-sm' : 'price-xs'; 
  return <AppText variant={variant} color="dark" {...props} />;
};

export const PriceText: React.FC<TextProps & { size?: 'lg' | 'md' | 'sm' | 'xs' }> = ({ size = 'md', ...props }) => (
  <AppText 
    variant={size === 'lg' ? 'price-lg' : size === 'md' ? 'price' : size === 'sm' ? 'price-sm' : 'price-xs'} 
    color="primary" 
    {...props} 
  />
);

export const CodeText: React.FC<TextProps> = (props) => (
  <AppText variant="code" weight={500} color="muted" {...props} />
);

export const Eyebrow: React.FC<TextProps> = (props) => (
  <AppText variant="eyebrow" weight={500} color="muted" {...props} />
);

export const SectionAction: React.FC<TextProps> = (props) => (
  <AppText variant="caption" weight={700} color="primary" className="tracking-widest uppercase italic text-[10px]" {...props} />
);

export const SectionSubtitle: React.FC<TextProps> = (props) => (
  <AppText variant="caption" weight={700} color="muted" className="text-[9px] uppercase tracking-[0.1em] italic leading-none mt-1.5 opacity-40" {...props} />
);

export const SectionAccent: React.FC<TextProps> = (props) => (
  <AppText variant="section-accent" weight={500} color="dark" {...props} />
);

export const PromoTitle: React.FC<TextProps> = (props) => (
  <AppText variant="promo-title" weight={600} color="dark" {...props} />
);
