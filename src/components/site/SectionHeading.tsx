import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id: string;
  label: string;
  title: string;
  text?: string;
  className?: string;
  tone?: "default" | "inverse";
}

export function SectionHeading({
  id,
  label,
  title,
  text,
  className,
  tone = "default",
}: SectionHeadingProps) {
  const inverse = tone === "inverse";
  return (
    <div className={cn("max-w-2xl", className)}>
      <p
        className={cn("eyebrow flex items-center gap-3", inverse ? "text-secondary" : "text-leaf")}
      >
        <span aria-hidden="true" className="h-px w-7 bg-current opacity-65" />
        {label}
      </p>
      <h2 id={id} className="display-lg mt-5">
        {title}
      </h2>
      {text ? (
        <p
          className={cn(
            "mt-6 max-w-xl text-lg leading-relaxed",
            inverse ? "text-primary-foreground/75" : "text-muted-foreground",
          )}
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}
