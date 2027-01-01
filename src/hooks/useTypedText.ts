import { useEffect, useState } from 'react';

interface UseTypedTextOptions {
  typeSpeed?: number;
  backSpeed?: number;
  pauseMs?: number;
}

/**
 * Lightweight, React 19-safe typing effect hook.
 * Respects `prefers-reduced-motion: reduce` by rendering the first string statically.
 */
export function useTypedText(
  strings: readonly string[],
  { typeSpeed = 55, backSpeed = 35, pauseMs = 1500 }: UseTypedTextOptions = {}
): string {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState(() => strings[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || strings.length <= 1) {
      setDisplayText(strings[0] ?? '');
      return;
    }

    const current = strings[index % strings.length];
    let timeoutId: number;

    if (!isDeleting && displayText === current) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % strings.length);
      return;
    } else {
      const nextLength = isDeleting ? displayText.length - 1 : displayText.length + 1;
      const delay = isDeleting ? backSpeed : typeSpeed;
      timeoutId = window.setTimeout(() => {
        setDisplayText(current.slice(0, nextLength));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [backSpeed, displayText, index, isDeleting, pauseMs, reducedMotion, strings, typeSpeed]);

  return displayText;
}
