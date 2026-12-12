import React from "react";
import { getTechIcon } from "@/data/techIcons";
import { cn } from "@/lib/utils";

// A technology chip with its brand logo. `size="lg"` is used in the marquee.
function TechLogo({ name, size = "sm", className }) {
  const { Icon, color } = getTechIcon(name);
  const large = size === "lg";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border border-border bg-card text-card-foreground font-medium whitespace-nowrap transition-colors duration-200 hover:border-primary",
        large ? "px-4 py-2.5 text-sm" : "px-2.5 py-1 text-xs",
        className
      )}
    >
      <Icon
        aria-hidden="true"
        className={large ? "h-5 w-5 shrink-0" : "h-3.5 w-3.5 shrink-0"}
        style={{ color }}
      />
      {name}
    </span>
  );
}

export default TechLogo;
