import { cn } from '@/lib/utils';

export function GlitchDivider({ className }: { className?: string }) {
  return (
    <div role="separator" aria-hidden className={cn('relative h-[1px] w-full my-12', className)}>
      <span className="absolute inset-x-0 top-0 h-[1px] bg-[var(--color-hive-green)]" />
      <span className="absolute inset-x-0 top-0 h-[1px] bg-[var(--color-hive-magenta)] translate-x-[2px] mix-blend-screen" />
      <span className="absolute inset-x-0 top-0 h-[1px] bg-[var(--color-hive-cyan)] -translate-x-[2px] mix-blend-screen" />
    </div>
  );
}
