import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeSection, setActiveSection] = useState<string>(
    sectionIds[0] ?? 'home'
  );

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort(
              (a, b) => b.intersectionRatio - a.intersectionRatio
            );

          if (visible.length > 0 && visible[0].target.id) {
            setActiveSection(visible[0].target.id);
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0.1, 0.25, 0.5],
        }
      );

      elements.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }

    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = elements.length - 1; i >= 0; i -= 1) {
        if (elements[i].offsetTop <= scrollY) {
          setActiveSection(elements[i].id);
          return;
        }
      }
      setActiveSection(elements[0].id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeSection;
}
