import { useEffect, useState } from 'react';

/**
 * Tracks whether the viewport has scrolled past `threshold` pixels using a passive listener.
 */
export function useScrollThreshold(threshold: number): boolean {
  const [isPast, setIsPast] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.scrollY > threshold;
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsPast(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isPast;
}
