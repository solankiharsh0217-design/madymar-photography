"use client";

import { useState, useEffect, useMemo } from "react";

interface Particle {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  driftDuration: number;
  opacity: number;
  blur: number;
}

function generateParticles(count: number): Particle[] {
  // Seeded pseudo-random for consistent SSR/client render
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807 + 0) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: rand() * 100,
    size: rand() * 20 + 8,
    delay: rand() * 15,
    duration: rand() * 12 + 14,
    driftDuration: rand() * 6 + 6,
    opacity: rand() * 0.3 + 0.15,
    blur: rand() * 2 + 1,
  }));
}

export default function FloatingParticles({ count = 18 }: { count?: number }) {
  const [mounted, setMounted] = useState(false);
  const particles = useMemo(() => generateParticles(count), [count]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="absolute inset-0 overflow-hidden pointer-events-none" />;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full will-change-transform"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, rgba(242, 196, 206, ${p.opacity}) 0%, rgba(212, 165, 116, ${p.opacity * 0.5}) 70%, transparent 100%)`,
            animation: `float-up ${p.duration}s ease-in-out ${p.delay}s infinite, drift ${p.driftDuration}s ease-in-out infinite`,
            filter: `blur(${p.blur}px)`,
          }}
        />
      ))}
    </div>
  );
}
