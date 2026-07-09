import type { AnchorHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

/**
 * Primary CTA. Gold-foil gradient fill with a 1px border gradient running the
 * opposite direction. Sized to its content, with the label and a white arrow
 * separated by at least a 20px gap.
 */
export function Button({ children, className = "", ...props }: ButtonProps) {
  return (
    <a
      {...props}
      className={`btn-gradient group inline-flex w-fit items-center gap-5 rounded-[11px] px-5 py-3 shadow-md transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_8px_24px_rgba(197,169,94,0.45)] active:scale-95 active:translate-y-0 ${className}`}
    >
      <span className="font-display font-black uppercase tracking-wide text-brand-black">{children}</span>
      <span
        className="text-white transition-transform duration-200 ease-brand group-hover:translate-x-1"
        aria-hidden="true"
      >
        →
      </span>
    </a>
  );
}
