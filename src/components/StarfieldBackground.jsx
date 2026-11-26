import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function StarfieldBackground() {
  const stars = useMemo(() => {
    return Array.from({ length: 65 }, (_, i) => ({
      id: i,
      left: `${(i * 37.7 + 11) % 100}%`,
      top: `${(i * 53.3 + 7) % 100}%`,
      size: i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5,
      delay: (i * 0.23) % 4,
      duration: 2.5 + (i % 4) * 1.1,
      driftY: (i % 3 === 0 ? -16 : -10),
    }));
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Deep cosmic midnight base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, #240d35 0%, #10061b 45%, #06030a 100%)',
        }}
      />

      {/* Ambient breathing nebula glows */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.22, 0.36, 0.22],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(236,72,153,0.38) 0%, rgba(139,92,246,0.22) 50%, transparent 75%)',
        }}
      />

      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.16, 0.28, 0.16],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-36 -right-24 w-[480px] h-[480px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.34) 0%, rgba(236,72,153,0.16) 55%, transparent 75%)',
        }}
      />

      <motion.div
        animate={{
          scale: [1.05, 0.95, 1.05],
          opacity: [0.12, 0.22, 0.12],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-1/3 -left-32 w-[400px] h-[400px] rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(99,102,241,0.28) 0%, rgba(192,132,252,0.12) 60%, transparent 75%)',
        }}
      />

      {/* Twinkling starfield */}
      {stars.map((star) => (
        <motion.span
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow:
              star.size > 2
                ? '0 0 8px rgba(255, 255, 255, 0.7)'
                : 'none',
          }}
          animate={{
            opacity: [0.15, 0.85, 0.15],
            scale: [0.85, 1.25, 0.85],
            y: [0, star.driftY, 0],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
