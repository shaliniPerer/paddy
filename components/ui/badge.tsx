import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center border border-gold-600/35 bg-gold-300/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-earth-700",
        className
      )}
      {...props}
    />
  );
}
