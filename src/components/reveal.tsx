"use client";

import { useEffect, useRef } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
  id,
  tabIndex,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  tabIndex?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Content is visible in the initial HTML, even without JavaScript.
    if (node.getBoundingClientRect().top < window.innerHeight) return;
    node.dataset.revealPending = "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          delete node.dataset.revealPending;
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      delete node.dataset.revealPending;
    };
  }, []);

  return (
    <div
      id={id}
      ref={ref}
      tabIndex={tabIndex}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
