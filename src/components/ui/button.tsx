import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function IconButton({
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full border border-border bg-background/90 text-muted-foreground backdrop-blur transition hover:border-primary/50 hover:text-primary disabled:pointer-events-none disabled:opacity-50",
        focusRing,
        className,
      )}
      {...props}
    />
  );
}

export function ActionLink({
  className,
  variant = "primary",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "primary" | "secondary" | "ghost" }) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg min-h-11 px-4 py-2.5 font-mono text-[13px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        variant === "primary" &&
          "border border-primary bg-primary font-medium text-primary-foreground hover:-translate-y-0.5 hover:bg-primary/90",
        variant === "secondary" &&
          "border border-border bg-background/80 text-foreground hover:border-primary/40 hover:text-foreground",
        variant === "ghost" && "min-w-11 px-2 text-muted-foreground hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
