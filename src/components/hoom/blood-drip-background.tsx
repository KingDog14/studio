'use client';

import { useEffect, useState } from 'react';

// A component for the demon paw print shape.
// This makes the code cleaner and allows for easy reuse.
const DemonPawPrint = ({ opacity }: { opacity: number }) => (
  <g 
    fill="hsl(var(--destructive) / 0.4)" 
    style={{ 
      opacity, 
      transition: 'opacity 0.5s ease-in-out'
    }}
  >
    {/* Main pad */}
    <path d="M41.7,66.2C29.2,74,13.2,70,9.4,57.5c-2.3-7.6,0.5-15.8,6.8-20.9c9.5-7.7,23-5.7,30.7,3.8C54.6,52.8,54.1,62.4,41.7,66.2z"/>
    {/* Claws */}
    <path d="M8.2,32.3c-4.1-3.3-5-9.2-1.7-13.3c3.3-4.1,9.2-5,13.3-1.7c4.1,3.3,5,9.2,1.7,13.3C28.2,34.7,22.3,35.6,18.2,32.3z"/>
    <path d="M37.3,13.4c-4.1-3.3-5-9.2-1.7-13.3c3.3-4.1,9.2-5,13.3-1.7c4.1,3.3,5,9.2,1.7,13.3C47.3,15.8,41.4,16.7,37.3,13.4z"/>
    <path d="M62.3,34.2c-4.1-3.3-5-9.2-1.7-13.3c3.3-4.1,9.2-5,13.3-1.7c4.1,3.3,5,9.2,1.7,13.3C72.3,36.6,66.4,37.5,62.3,34.2z"/>
  </g>
);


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

  const drippyPaths = [
    { d: "M 10 0 C 12 20, 8 40, 10 60 C 12 80, 8 100, 10 120 V 1000", length: 1000, delay: 0 },
    { d: "M 25 0 V 30 C 23 40, 27 50, 25 60 V 1000", length: 1000, delay: 0.2 },
    { d: "M 40 0 C 38 50, 42 100, 40 150 C 38 200, 42 250, 40 300 V 1000", length: 1000, delay: 0.1 },
    { d: "M 60 0 C 58 30, 62 60, 60 90 V 1000", length: 1000, delay: 0.4 },
    { d: "M 75 0 V 50 C 70 60, 80 70, 75 80 V 1000", length: 1000, delay: 0.05 },
    { d: "M 90 0 C 88 100, 92 200, 90 300 C 88 400, 92 500, 90 600 V 1000", length: 1000, delay: 0.3 },
  ];
  
  const pawPrints = [
    { x: 10, y: 200, rotate: -25, scale: 0.3, appearAt: 0.15 },
    { x: 85, y: 350, rotate: 10, scale: 0.4, appearAt: 0.35 },
    { x: 20, y: 550, rotate: -5, scale: 0.5, appearAt: 0.6 },
    { x: 75, y: 750, rotate: 30, scale: 0.35, appearAt: 0.8 },
  ];

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
      <svg width="100%" height="100%" viewBox="0 0 100 1000" preserveAspectRatio="none">
        {drippyPaths.map((drip, i) => {
          const progressAfterDelay = Math.max(0, (scrollProgress - drip.delay) / (1 - drip.delay));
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

        {pawPrints.map((paw, i) => {
          // Fade the paw print in over a 10% scroll distance
          const opacity = Math.min(1, Math.max(0, (scrollProgress - paw.appearAt) / 0.1));
          return (
              <g key={`paw-g-${i}`} transform={`translate(${paw.x} ${paw.y}) rotate(${paw.rotate}) scale(${paw.scale})`}>
                  <DemonPawPrint opacity={opacity} />
              </g>
          );
        })}
      </svg>
    </div>
  );
}
