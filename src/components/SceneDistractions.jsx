import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Brain, MapPin, CloudRain, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/soundEngine';

const ICONS = {
  work: Briefcase,
  stress: Brain,
  distance: MapPin,
  baddays: CloudRain,
};

// Target resting spots around the edges when moved aside (matching the video!)
const ASIDE_SPOTS = {
  work: { x: -120, y: 125, rotate: -22 },
  baddays: { x: 122, y: 120, rotate: 18 },
  stress: { x: 118, y: -115, rotate: 20 },
  distance: { x: -118, y: -118, rotate: -18 },
};

export default function SceneDistractions({ config, onComplete }) {
  const stageRef = useRef(null);
  const [clearedIds, setClearedIds] = useState([]);
  const [giftOpened, setGiftOpened] = useState(false);

  const allCleared = clearedIds.length >= config.distractions.length;

  const markCleared = (id) => {
    if (!clearedIds.includes(id)) {
      soundEngine.playCardSwipe();
      setClearedIds((prev) => [...prev, id]);
    }
  };

  const handleGiftClick = () => {
    if (giftOpened) return;
    setGiftOpened(true);
    soundEngine.playGiftReveal();

    confetti({
      particleCount: 95,
      spread: 85,
      startVelocity: 36,
      origin: { y: 0.55 },
      colors: ['#ec4899', '#facc15', '#a855f7', '#38bdf8', '#ffffff', '#fb7185'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.6 },
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.6 },
      });
    }, 180);

    setTimeout(() => {
      onComplete();
    }, 620);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -14 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center select-none w-full max-w-sm px-4"
    >
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-white">
        {config.distractionsTitle}
      </h2>
      <p className="mt-1.5 text-sm sm:text-base text-slate-400 font-medium">
        {allCleared ? 'Tap the gift to open ✨' : config.distractionsSubtitle}
      </p>

      {/* Interactive Stage */}
      <div
        ref={stageRef}
        className="stage-card mt-7 w-[296px] sm:w-[320px] h-[306px] rounded-[28px] relative flex items-center justify-center overflow-hidden"
      >
        {/* Subtle radial glow behind gift box */}
        <motion.div
          animate={{
            opacity: allCleared ? [0.55, 0.9, 0.55] : 0.25,
            scale: allCleared ? [1, 1.2, 1] : 0.95,
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-40 h-40 rounded-full blur-2xl pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(236,72,153,0.55) 0%, transparent 70%)',
          }}
        />

        {/* Hidden Gift Box Underneath */}
        <motion.button
          type="button"
          aria-label="Open your gift"
          onClick={handleGiftClick}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          animate={
            giftOpened
              ? { scale: [1, 1.25, 0], opacity: [1, 1, 0] }
              : allCleared
              ? { scale: [1, 1.07, 1], rotate: [0, -3, 3, 0] }
              : { scale: 1 }
          }
          transition={
            giftOpened
              ? { duration: 0.45 }
              : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative z-10 w-[84px] h-[84px] rounded-[22px] flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
          style={{
            background: 'linear-gradient(135deg, #ff3d7f 0%, #db2777 100%)',
            boxShadow:
              '0 14px 36px rgba(236, 72, 153, 0.55), inset 0 2px 6px rgba(255, 255, 255, 0.35)',
          }}
        >
          <Gift className="w-10 h-10 text-white stroke-[2]" />
        </motion.button>

        {/* Draggable / Click-to-clear Distraction Cards */}
        {config.distractions.map((card, index) => {
          const IconComponent = ICONS[card.id] || Briefcase;
          const isCleared = clearedIds.includes(card.id);
          const aside = ASIDE_SPOTS[card.id] || { x: 120, y: 120, rotate: 15 };

          return (
            <motion.div
              key={card.id}
              drag
              dragElastic={0.25}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                const dist = Math.hypot(info.offset.x, info.offset.y);
                if (dist > 45) {
                  markCleared(card.id);
                }
              }}
              onClick={() => markCleared(card.id)}
              initial={{
                x: card.initialX,
                y: card.initialY,
                rotate: card.initialRotate,
                opacity: 0,
                scale: 0.85,
              }}
              animate={
                isCleared
                  ? {
                      x: aside.x,
                      y: aside.y,
                      rotate: aside.rotate,
                      scale: 0.88,
                      opacity: 0.52,
                    }
                  : {
                      x: card.initialX,
                      y: card.initialY,
                      rotate: card.initialRotate,
                      scale: 1,
                      opacity: 1,
                    }
              }
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 22,
                delay: isCleared ? 0 : index * 0.07,
              }}
              whileHover={!isCleared ? { scale: 1.04, cursor: 'grab' } : {}}
              whileDrag={{ scale: 1.08, cursor: 'grabbing', zIndex: 40 }}
              style={{
                zIndex: isCleared ? 5 : 20 + card.zIndex,
                backgroundColor: card.bg,
                borderColor: card.border,
              }}
              className="absolute w-[112px] h-[142px] rounded-2xl border-2 shadow-[0_14px_30px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center gap-2.5 p-3 touch-none select-none"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/55 shadow-sm"
                style={{ color: card.iconColor }}
              >
                <IconComponent className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span
                className="text-sm font-bold tracking-tight"
                style={{ color: card.textColor }}
              >
                {card.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Subtle status / helper hint */}
      <p className="mt-4 text-xs text-slate-500">
        {allCleared
          ? 'All distractions cleared!'
          : `Drag or tap each card (${clearedIds.length}/${config.distractions.length})`}
      </p>
    </motion.div>
  );
}
