import { useRef, type ReactNode } from "react";
import { useSectionTransition } from "@/hooks/useSectionTransition";
import { cn } from "@/lib/utils";
import { AnimatedHeading } from "./animated-heading";

export function Panel({
  children,
  className,
  corners = true,
  spotlight = false,
}: {
  children: ReactNode;
  className?: string;
  corners?: boolean;
  spotlight?: boolean;
}) {
  return (
    <div
      data-spotlight={spotlight || undefined}
      className={cn("hud-panel", corners && "hud-corner", className)}
    >
      {children}
    </div>
  );
}

export function SectionHeader({
  code,
  title,
  subtitle,
}: {
  code: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div data-reveal className="mb-12">
      <div className="flex items-center gap-3">
        <span className="motion-pulse-dot size-1.5 rounded-full bg-primary shadow-[0_0_12px_currentColor]" />
        <span data-motion="label" className="hud-label">
          {code}
        </span>
        <span
          data-motion="rule"
          data-header-rule
          className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent"
        />
      </div>
      <AnimatedHeading
        className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold"
        text={title}
      />
      {subtitle && (
        <p
          data-motion
          className="mt-3 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed"
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionTransition(sectionRef);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn("relative scroll-mt-28 px-6 py-24 sm:py-28", className)}
    >
      <div data-section-content className="mx-auto w-full max-w-6xl">
        {children}
      </div>
    </section>
  );
}
