import type { AnchorHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: "primary" | "light";
}

/**
 * CTA button. Gold-foil gradient fill by default, or a white/gray "light"
 * variant for secondary CTAs. Fills its container on mobile and shrinks to
 * fit its content at the md breakpoint and up.
 */
export function Button({ children, className = "", variant = "primary", ...props }: ButtonProps) {
  const variantClass = variant === "light" ? "btn-gradient-light text-[#a48739]" : "btn-gradient text-brand-black";

  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      className={`${variantClass} inline-flex w-full items-center justify-center rounded-[11px] px-5 py-3 shadow-md transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_8px_24px_rgba(197,169,94,0.45)] active:scale-95 active:translate-y-0 md:w-fit ${className}`}
    >
      <span className="font-display font-black uppercase tracking-wide">{children}</span>
    </a>
  );
}
