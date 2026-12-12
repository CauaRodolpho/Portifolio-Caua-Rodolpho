import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function TechBadge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn("project-tech-label text-xs leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  );
}
