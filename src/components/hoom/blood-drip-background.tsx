'use client';

import { useEffect, useState } from 'react';

export function BloodDripBackground() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress = totalScrollHeight > 0 ? Math.min(1, currentScroll / totalScrollHeight) : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // More realistic, varied drip paths
  const drippyPaths = [
    { d: "M 10 0 C 12 20, 8 40, 10 60 C 12 80, 8 100, 10 120 V 1000", length: 1000, delay: 0 },
    { d: "M 25 0 V 30 C 23 40, 27 50, 25 60 V 1000", length: 1000, delay: 0.2 },
    { d: "M 40 0 C 38 50, 42 100, 40 150 C 38 200, 42 250, 40 300 V 1000", length: 1000, delay: 0.1 },
    { d: "M 60 0 C 58 30, 62 60, 60 90 V 1000", length: 1000, delay: 0.4 },
    { d: "M 75 0 V 50 C 70 60, 80 70, 75 80 V 1000", length: 1000, delay: 0.05 },
    { d: "M 90 0 C 88 100, 92 200, 90 300 C 88 400, 92 500, 90 600 V 1000", length: 1000, delay: 0.3 },
  ];

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
      <svg width="100%" height="100%" viewBox="0 0 100 1000" preserveAspectRatio="none">
        {drippyPaths.map((drip, i) => {
          // Adjust progress based on delay so drips start at different times
          const progressAfterDelay = Math.max(0, (scrollProgress - drip.delay) / (1 - drip.delay));
          
          // Animate the strokeDashoffset to "draw" the line
          const strokeDashoffset = drip.length * (1 - progressAfterDelay);
          
          return (
            <path
              key={i}
              d={drip.d}
              stroke="hsl(var(--destructive) / 0.5)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              style={{
                strokeDasharray: drip.length,
                strokeDashoffset: strokeDashoffset,
                transition: 'stroke-dashoffset 0.2s linear'
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
