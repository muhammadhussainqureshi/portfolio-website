'use client';

import { cn } from '@/lib/utils/cn';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost';
  as?: 'button' | 'a';
  href?: string;
};

export function Button({
  variant = 'primary',
  as: Tag = 'button',
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-200 px-6 py-3 cursor-pointer';

  const variants = {
    primary:
      'bg-[#2997FF] text-black hover:bg-[#30a5ff] active:scale-[0.98]',
    ghost:
      'border border-[#1e1e1e] text-[#f5f5f7] hover:border-[#424245] hover:bg-[#0f0f0f] active:scale-[0.98]',
  };

  if (Tag === 'a') {
    return (
      <a href={href} className={cn(base, variants[variant], className)}>
        {children}
      </a>
    );
  }

  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
