import { cn } from "@/lib/utils";

/** Wordmark with a small yellow cloth-square; inherits the current text color. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span aria-hidden="true" className="size-4 -rotate-6 rounded-[3px] bg-accent" />
      <span className="font-display text-[1.35rem] font-extrabold leading-none tracking-[-0.02em]">
        FirstVille
      </span>
    </span>
  );
}
