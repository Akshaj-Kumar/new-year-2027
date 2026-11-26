import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/soundEngine';

const HOLD_DURATION_MS = 1350;

export default function SceneHoldHeart({ config, onComplete }) {
  const [isHolding, setIsHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState([]);

  const rafRef = useRef(null);
  const startTimeRef = useRef(0);
  const lastChimeStepRef = useRef(-1);
  const heartIdRef = useRef(0);

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const spawnMiniHeart = () => {
    const id = ++heartIdRef.current;
    const offsetX = (Math.random() - 0.5) * 70;
    setFloatingHearts((prev) => [...prev.slice(-8), { id, x: offsetX }]);
  };

  useEffect(() => {
    if (!isHolding || completed) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (!completed && progress > 0) {
        // Smooth decay when released early
        const decay = () => {
          setProgress((prev) => {
            if (prev <= 0.02) return 0;
            rafRef.current = requestAnimationFrame(decay);
            return prev - 0.045;
          });
        };
        rafRef.current = requestAnimationFrame(decay);
      }
      return;
    }

    startTimeRef.current = performance.now() - progress * HOLD_DURATION_MS;
    lastChimeStepRef.current = Math.floor(progress * 4);

    const tick = (now) => {
      const elapsed = now - startTimeRef.current;
      const next = Math.min(1, elapsed / HOLD_DURATION_MS);
      setProgress(next);

      const step = Math.floor(next * 4);
      if (step > lastChimeStepRef.current && next < 1) {
        lastChimeStepRef.current = step;
        soundEngine.playHoldPulse(next);
        spawnMiniHeart();
      }

      if (next >= 1) {
        setCompleted(true);
        setIsHolding(false);
        soundEngine.playHoldComplete();
        soundEngine.startAmbientMusic();

        confetti({
          particleCount: 45,
          spread: 65,
          origin: { y: 0.55 },
          colors: ['#ec4899', '#f472b6', '#c084fc', '#fde047', '#ffffff'],
        });

        setTimeout(() => {
          onComplete();
        }, 420);
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isHolding, completed]);

  const startHold = (e) => {
    if (e && e.cancelable) e.preventDefault();
    if (completed) return;
    soundEngine.init();
    setIsHolding(true);
  };

  const endHold = () => {
    if (completed) return;
    setIsHolding(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center select-none w-full max-w-sm px-4"
    >
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-2xl sm:text-[28px] font-bold tracking-tight bg-gradient-to-r from-pink-200 via-pink-400 to-fuchsia-300 bg-clip-text text-transparent drop-shadow-[0_2px_18px_rgba(244,114,182,0.35)]"
      >
        {config.holdTitle}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.22 }}
        className="mt-1.5 text-sm sm:text-base text-slate-400 font-medium"
      >
        {config.holdSubtitle}
      </motion.p>

      {/* Dark Stage Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25, duration: 0.45 }}
        className="stage-card mt-7 w-[278px] sm:w-[296px] h-[288px] rounded-[28px] flex flex-col items-center justify-center relative overflow-hidden"
      >
        {/* Subtle inner glow expanding while holding */}
        <motion.div
          animate={{
            opacity: isHolding ? 0.45 + progress * 0.45 : 0.15,
            scale: isHolding ? 0.9 + progress * 0.5 : 0.85,
          }}
          className="absolute w-44 h-44 rounded-full pointer-events-none blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(236,72,153,0.45) 0%, transparent 70%)',
          }}
        />

        {/* Floating mini hearts during charge */}
        <AnimatePresence>
          {floatingHearts.map((h) => (
            <motion.span
              key={h.id}
              initial={{ opacity: 0.95, y: 0, x: h.x, scale: 0.6 }}
              animate={{ opacity: 0, y: -95, scale: 1.15 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="absolute text-pink-400 text-sm pointer-events-none z-20"
            >
              ♥
            </motion.span>
          ))}
        </AnimatePresence>

        {/* Holdable Heart Button with SVG Progress Ring */}
        <div className="relative flex items-center justify-center">
          <svg
            width="124"
            height="124"
            viewBox="0 0 124 124"
            className="-rotate-90 drop-shadow-[0_0_12px_rgba(236,72,153,0.4)]"
          >
            <defs>
              <linearGradient id="holdRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f472b6" />
                <stop offset="50%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>
            {/* Background track */}
            <circle
              cx="62"
              cy="62"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="4.5"
            />
            {/* Active progress */}
            <circle
              cx="62"
              cy="62"
              r={radius}
              fill="none"
              stroke="url(#holdRingGrad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>

          <motion.button
            type="button"
            aria-label="Tap and hold heart"
            onPointerDown={startHold}
            onPointerUp={endHold}
            onPointerLeave={endHold}
            onPointerCancel={endHold}
            onKeyDown={(e) => {
              if ((e.key === ' ' || e.key === 'Enter') && !isHolding) {
                startHold(e);
              }
            }}
            onKeyUp={endHold}
            onContextMenu={(e) => e.preventDefault()}
            whileHover={{ scale: 1.04 }}
            animate={{
              scale: isHolding ? 0.94 + progress * 0.1 : [1, 1.04, 1],
            }}
            transition={
              isHolding
                ? { duration: 0.1 }
                : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
            }
            className="absolute w-[84px] h-[84px] rounded-full bg-[#1e172a] border border-white/10 shadow-[inset_0_2px_10px_rgba(255,255,255,0.08),0_10px_25px_rgba(0,0,0,0.6)] flex items-center justify-center cursor-pointer touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
          >
            <motion.svg
              viewBox="0 0 24 24"
              className="w-10 h-10 drop-shadow-[0_0_12px_rgba(244,114,182,0.75)]"
              animate={
                isHolding
                  ? { scale: [1, 1.18, 1] }
                  : { scale: [1, 1.08, 1] }
              }
              transition={{
                duration: isHolding ? 0.35 : 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <defs>
                <linearGradient id="heartFill" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fb7185" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <path
                fill="url(#heartFill)"
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </motion.svg>
          </motion.button>
        </div>

        <motion.p
          animate={{ opacity: isHolding ? 0.95 : [0.55, 0.9, 0.55] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-5 text-xs sm:text-sm tracking-wide text-slate-400 font-medium"
        >
          {completed
            ? 'Unlocked ✨'
            : isHolding
            ? 'Keep holding...'
            : config.holdPrompt}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
