import { cn } from '@/lib/utils';

type Props = {
  num: string;
  title: string;
  className?: string;
};

/**
 * Numbered section label like "01 / HERO". Editorial-mono, used at the top of
 * each landing section to give a sense of progression as the user scrolls.
 */
export function SectionLabel({ num, title, className }: Props) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-white/55 mb-10 md:mb-14',
        className,
      )}
    >
      <span className="text-[var(--color-hive-green)]">{num}</span>
      <span className="h-px w-16 bg-white/25" aria-hidden />
      <span>{title}</span>
    </div>
  );
}
