import { useEffect, useRef, useCallback } from 'react';

export function useInfiniteScroll(onIntersect) {
  const sentinelRef = useRef(null);

  const stableCallback = useCallback(onIntersect, [onIntersect]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          stableCallback();
        }
      },
      { threshold: 1.0 }
    );

    const el = sentinelRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [stableCallback]);

  return sentinelRef;
}