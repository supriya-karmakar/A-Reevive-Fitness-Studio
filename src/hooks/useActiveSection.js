import { useEffect, useState } from 'react';

/** Tracks which `section[data-section]` sits in the middle band of the viewport. */
export function useActiveSection(initial = 'hero') {
  const [active, setActive] = useState(initial);
  useEffect(() => {
    const sections = document.querySelectorAll('section[data-section]');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.getAttribute('data-section'));
      });
    }, { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 });
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);
  return active;
}
