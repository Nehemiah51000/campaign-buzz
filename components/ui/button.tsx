/**
 * The basic button. Three looks from the design system: primary (maroon),
 * secondary (outlined card) and ghost (text only). 48 px high, full width by
 * default because most buttons on a phone are.
 */
import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

const STYLES: Record<Variant, string> = {
  primary: 'bg-primary text-white',
  secondary: 'border border-line bg-card text-ink',
  ghost: 'text-ink',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  fullWidth = true,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`min-h-touch rounded-button px-4 font-semibold disabled:opacity-60 ${
        fullWidth ? 'w-full' : ''
      } ${STYLES[variant]} ${className}`}
      {...props}
    />
  );
}
