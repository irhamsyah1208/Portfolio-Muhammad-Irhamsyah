'use client';
import { useEffect, useState } from 'react';

export default function MagicGlow() {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setPos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 transition-all duration-500"
      style={{
        background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(168,85,247,0.2), transparent 60%)`,
        filter: 'blur(80px)',
      }}
    />
  );
}
