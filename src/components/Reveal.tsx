import type { ElementType, ReactNode } from "react";
import { useInView } from "../hooks/useInView";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}

/**
 * Wraps content in a fade-in + slide-up reveal that triggers once
 * the element scrolls into the viewport. See [data-reveal] in index.css.
 */
export function Reveal({ children, as: Tag = "div", delay = 0, className = "" }: RevealProps) {
  const { ref, isVisible } = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref}
      data-reveal
      data-visible={isVisible}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={className}
    >
      {children}
    </Tag>
  );
}
