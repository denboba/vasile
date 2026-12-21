import { cn } from "@/lib/utils";

/** Minimal leaf symbol; inherits the current text color. */
export function BrandSymbol({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-6", className)}
    >
      <path d="M4.5 19.5c0-9 5.6-15 15-15 0 9.4-6 15-15 15Z" />
      <path d="M4.5 19.5 13 11" />
    </svg>
  );
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandSymbol />
      <span className="flex flex-col leading-none">
        <span className="text-[1.3rem] font-medium tracking-[-0.03em]">FirstVille</span>
        <span className="mt-1 text-[0.5625rem] font-medium uppercase tracking-[0.28em] opacity-75">
          Cleaning Services
        </span>
      </span>
    </span>
  );
}
