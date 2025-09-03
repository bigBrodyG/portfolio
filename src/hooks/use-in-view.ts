"use client";

import { useState, useEffect, useRef, useCallback } from "react";

type UseInViewOptions = IntersectionObserverInit & {
  triggerOnce?: boolean;
};

export function useInView<T extends HTMLElement>(
  options: UseInViewOptions = { triggerOnce: true }
) {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  const { triggerOnce, ...observerOptions } = options;

  const callback = useCallback(
    (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        setIsInView(true);
        if (triggerOnce && ref.current) {
          observer.unobserve(ref.current);
        }
      }
    },
    [triggerOnce]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(callback, observerOptions);
    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, callback, observerOptions]);

  return { ref, isInView };
}
