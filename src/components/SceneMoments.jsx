import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundEngine } from '../utils/soundEngine';

function shuffleMoments(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function SceneMoments({ config, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const moments = useMemo(() => shuffleMoments(config.moments), [config.moments]);

  const handleNext = () => {
    soundEngine.playPolaroidFlip();
    if (currentIndex < moments.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -14 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center select-none w-full max-w-sm px-4"
    >
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
        {config.momentsTitle}
      </h2>

      {/* Polaroid Stack */}
      <div className="relative mt-7 w-[276px] sm:w-[296px] h-[338px] sm:h-[358px] flex items-center justify-center">
        {/* Background stacked depth cards */}
        {moments.slice(currentIndex + 1).map((moment, idx) => {
          const depth = idx + 1;
          return (
            <div
              key={moment.id}
              style={{
                transform: `rotate(${moment.rotate * -1.3}deg) scale(${
                  1 - depth * 0.035
                }) translateY(${depth * 6}px)`,
                zIndex: 10 - depth,
              }}
              className="absolute inset-0 rounded-2xl bg-[#f5f3ee] p-3 pb-12 shadow-[0_18px_40px_rgba(0,0,0,0.6)] border border-white/60 pointer-events-none transition-transform duration-300"
            >
              <div className="w-full h-full rounded-lg bg-slate-200 overflow-hidden">
                <img
                  src={moment.image}
                  alt={moment.caption}
                  className="w-full h-full object-cover opacity-85"
                />
              </div>
            </div>
          );
        })}

        {/* Active Top Polaroid */}
        <AnimatePresence mode="popLayout">
          {moments[currentIndex] && (
            <motion.button
              type="button"
              key={moments[currentIndex].id}
              onClick={handleNext}
              initial={{
                scale: 0.92,
                opacity: 0,
                rotate: moments[currentIndex].rotate * 2,
                y: 16,
              }}
              animate={{
                scale: 1,
                opacity: 1,
                rotate: moments[currentIndex].rotate,
                y: 0,
              }}
              exit={{
                x: 220,
                y: -25,
                rotate: 16,
                opacity: 0,
                scale: 0.9,
              }}
              transition={{ type: 'spring', stiffness: 250, damping: 22 }}
              whileHover={{ scale: 1.025, rotate: 0 }}
              whileTap={{ scale: 0.97 }}
              style={{ zIndex: 25 }}
              className="absolute inset-0 rounded-2xl bg-[#faf8f4] p-3.5 pb-12 shadow-[0_26px_55px_rgba(0,0,0,0.72)] border border-white cursor-pointer flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              {/* Subtle translucent tape at top */}
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 rounded-sm bg-white/40 backdrop-blur-sm border border-white/40 rotate-[-2deg] shadow-sm pointer-events-none" />

              <div className="w-full flex-1 rounded-lg overflow-hidden bg-[#ebe7df] shadow-inner">
                <img
                  src={moments[currentIndex].image}
                  alt={moments[currentIndex].caption}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </div>

              <span className="mt-3 font-hand text-lg text-slate-700 tracking-wide leading-none">
                {moments[currentIndex].caption}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Prompt & Dots */}
      <p className="mt-6 text-xs sm:text-sm text-slate-400 font-medium">
        {config.momentsPrompt}
      </p>

      <div className="mt-3 flex items-center gap-2">
        {moments.map((m, idx) => (
          <span
            key={m.id}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? 'w-5 bg-pink-400'
                : idx < currentIndex
                ? 'w-1.5 bg-pink-400/40'
                : 'w-1.5 bg-white/20'
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}
