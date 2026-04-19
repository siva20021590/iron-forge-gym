import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  className?: string;
  children?: ReactNode;
  center?: boolean;
  dark?: boolean;
}

export function Section({
  eyebrow,
  title,
  description,
  className,
  children,
  center,
  dark,
}: SectionProps) {
  return (
    <section
      className={cn(
        "py-16 sm:py-20",
        dark && "bg-iron-900 text-iron-100",
        className,
      )}
    >
      <div className="container-wide">
        {(eyebrow || title || description) && (
          <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
            {eyebrow && (
              <p
                className={cn(
                  "mb-3 text-xs font-semibold uppercase tracking-[0.3em]",
                  dark ? "text-brand-300" : "text-brand-600",
                )}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                className={cn(
                  "font-display text-3xl font-semibold uppercase tracking-tight sm:text-4xl lg:text-5xl",
                  dark ? "text-white" : "text-iron-900",
                )}
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                className={cn(
                  "mt-4 text-base leading-relaxed",
                  dark ? "text-iron-300" : "text-iron-600",
                )}
              >
                {description}
              </p>
            )}
          </div>
        )}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
