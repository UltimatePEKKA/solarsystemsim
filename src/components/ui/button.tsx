import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

const variants = {
  primary:
    "bg-accent text-accent-fg hover:bg-accent/90",
  ghost:
    "bg-transparent text-fg hover:bg-fg/10",
  outline:
    "bg-transparent text-fg shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]",
  quiet:
    "bg-bg-subtle/80 text-fg hover:bg-bg-subtle",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: "md" | "icon" | "sm";
};

export function Button({
  className,
  variant = "ghost",
  size = "md",
  type = "button",
  ...props
}: Props) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium",
        "transition-[background-color,box-shadow,transform,opacity] duration-[var(--motion-quick)] ease-[var(--ease-out)]",
        "active:not-disabled:scale-[0.96] disabled:opacity-40",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
        size === "md" && "h-11 rounded-md px-3.5 text-sm",
        size === "sm" && "h-9 rounded-sm px-3 text-xs tracking-wide",
        size === "icon" && "size-11 rounded-md",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
