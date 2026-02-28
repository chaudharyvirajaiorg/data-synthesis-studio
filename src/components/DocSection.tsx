import { forwardRef, type ReactNode } from "react";

interface DocSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export const DocSection = forwardRef<HTMLElement, DocSectionProps>(
  ({ id, title, subtitle, children }, ref) => {
    return (
      <section id={id} ref={ref} className="scroll-mt-8 py-8 first:pt-0">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-muted-foreground doc-prose">{subtitle}</p>
        )}
        <div className="mt-6 doc-prose space-y-4">{children}</div>
      </section>
    );
  }
);

DocSection.displayName = "DocSection";
