import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "paper" | "outline" | "ink";
  className?: string;
}

const badgeVariants = {
  paper: "bg-paper text-secondary border-transparent",
  outline: "bg-white text-ink border-line",
  ink: "bg-ink text-white border-ink",
};

export function Badge({
  children,
  variant = "paper",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center px-2.5 py-1 rounded-[6px] border text-[12px] font-medium leading-none",
        badgeVariants[variant],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
