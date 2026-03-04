import { cn } from '@/lib/utils/cn';

type TagProps = {
  children: React.ReactNode;
  className?: string;
};

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-block rounded-md bg-[#1a1a1a] px-2.5 py-1 font-mono text-[11px] text-[#86868b] tracking-tight border border-[#1e1e1e]',
        className
      )}
    >
      {children}
    </span>
  );
}
