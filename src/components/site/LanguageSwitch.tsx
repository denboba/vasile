import { useNavigate } from "@tanstack/react-router";
import { useSite } from "@/i18n/site-context";
import type { Lang } from "@/i18n/content";
import { cn } from "@/lib/utils";

const options: readonly { lang: Lang; label: string; name: string }[] = [
  { lang: "ro", label: "RO", name: "Română" },
  { lang: "en", label: "EN", name: "English" },
];

export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useSite();
  const navigate = useNavigate({ from: "/" });
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn("flex items-center text-[0.8125rem]", className)}
    >
      {options.map((option, index) => (
        <span key={option.lang} className="flex items-center">
          {index > 0 ? (
            <span aria-hidden="true" className="mx-1.5 opacity-40">
              /
            </span>
          ) : null}
          <button
            type="button"
            lang={option.lang}
            aria-label={option.name}
            aria-pressed={lang === option.lang}
            onClick={() => {
              setLang(option.lang);
              void navigate({
                search: (previous) => ({ ...previous, lang: option.lang }),
                replace: true,
              });
            }}
            className={cn(
              "cursor-pointer px-1 py-2 font-medium tracking-[0.12em] transition-opacity duration-300",
              lang === option.lang
                ? "underline decoration-1 underline-offset-[6px]"
                : "opacity-55 hover:opacity-100",
            )}
          >
            {option.label}
          </button>
        </span>
      ))}
    </div>
  );
}
