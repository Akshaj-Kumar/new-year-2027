import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

function BuntingFlags() {
  const flags = [
    { color: '#fb7185', x: 18 },
    { color: '#fbbf24', x: 52 },
    { color: '#34d399', x: 86 },
    { color: '#60a5fa', x: 120 },
    { color: '#c084fc', x: 154 },
    { color: '#f472b6', x: 188 },
    { color: '#facc15', x: 222 },
  ];
  return (
    <svg viewBox="0 0 260 44" className="w-full h-11 overflow-visible">
      <path
        d="M 4 4 Q 130 28 256 4"
        fill="none"
        stroke="#78716c"
        strokeWidth="1.6"
      />
      {flags.map((f, idx) => {
        const yTop = 10 + Math.sin(((idx + 0.5) / flags.length) * Math.PI) * 7;
        return (
          <polygon
            key={idx}
            points={`${f.x - 11},${yTop} ${f.x + 11},${yTop} ${f.x},${yTop + 21}`}
            fill={f.color}
            opacity="0.92"
          />
        );
      })}
    </svg>
  );
}

function CuteSnowmanSvg() {
  return (
    <svg viewBox="0 0 96 108" className="w-20 h-22 sm:w-22 sm:h-24 drop-shadow-sm">
      {/* Sparkles */}
      <path d="M14 26 L16 21 L18 26 L23 28 L18 30 L16 35 L14 30 L9 28 Z" fill="#facc15" />
      <circle cx="82" cy="24" r="2.2" fill="#93c5fd" />
      <circle cx="12" cy="68" r="2" fill="#f9a8d4" />

      {/* Twig arms */}
      <path d="M24 66 L10 56 M14 59 L11 52" stroke="#854d0e" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M72 66 L86 56 M82 59 L85 52" stroke="#854d0e" strokeWidth="2.5" strokeLinecap="round" />

      {/* Lower body */}
      <circle cx="48" cy="75" r="22" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.8" />
      {/* Buttons */}
      <circle cx="48" cy="70" r="2.3" fill="#334155" />
      <circle cx="48" cy="79" r="2.3" fill="#334155" />

      {/* Head */}
      <circle cx="48" cy="43" r="16" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.8" />

      {/* Red beanie */}
      <path d="M33 35 C34 20, 62 20, 63 35 Z" fill="#ef4444" />
      <rect x="31" y="33" width="34" height="6" rx="3" fill="#dc2626" />
      <circle cx="48" cy="19" r="4.5" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1" />

      {/* Eyes & cheeks */}
      <circle cx="42" cy="43" r="2" fill="#1e293b" />
      <circle cx="54" cy="43" r="2" fill="#1e293b" />
      <circle cx="38" cy="47" r="2.6" fill="#fda4af" opacity="0.7" />
      <circle cx="58" cy="47" r="2.6" fill="#fda4af" opacity="0.7" />

      {/* Carrot nose */}
      <polygon points="48,45 48,49 58,47" fill="#f97316" />

      {/* Smile */}
      <path d="M43 51 Q48 55 53 51" fill="none" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />

      {/* Cozy scarf */}
      <rect x="34" y="54" width="28" height="7" rx="3.5" fill="#ef4444" />
      <rect x="52" y="57" width="8" height="15" rx="3" fill="#dc2626" />
      <line x1="52" y1="63" x2="60" y2="63" stroke="#fef2f2" strokeWidth="1.8" />
    </svg>
  );
}

function CuteTeddyBearSvg() {
  return (
    <svg viewBox="0 0 96 108" className="w-20 h-22 sm:w-22 sm:h-24 drop-shadow-sm">
      {/* Stars */}
      <path d="M78 24 L80 19 L82 24 L87 26 L82 28 L80 33 L78 28 L73 26 Z" fill="#facc15" />
      <path d="M16 32 L17.5 29 L19 32 L22 33.5 L19 35 L17.5 38 L16 35 L13 33.5 Z" fill="#fbbf24" />

      {/* Ears */}
      <circle cx="31" cy="30" r="8.5" fill="#b46b35" />
      <circle cx="31" cy="30" r="4.5" fill="#f3c59f" />
      <circle cx="65" cy="30" r="8.5" fill="#b46b35" />
      <circle cx="65" cy="30" r="4.5" fill="#f3c59f" />

      {/* Body */}
      <ellipse cx="48" cy="75" rx="20" ry="21" fill="#c27841" />
      <ellipse cx="48" cy="76" rx="12" ry="13" fill="#f6d6b8" />

      {/* Arms (one waving!) */}
      <ellipse cx="26" cy="65" rx="7" ry="11" transform="rotate(35 26 65)" fill="#b46b35" />
      <ellipse cx="72" cy="60" rx="7" ry="11" transform="rotate(-40 72 60)" fill="#b46b35" />

      {/* Feet */}
      <ellipse cx="36" cy="93" rx="8" ry="5.5" fill="#a85e2a" />
      <ellipse cx="60" cy="93" rx="8" ry="5.5" fill="#a85e2a" />

      {/* Head */}
      <circle cx="48" cy="45" r="18" fill="#c27841" />
      <ellipse cx="48" cy="49" rx="9" ry="7" fill="#f6d6b8" />

      {/* Face */}
      <circle cx="41" cy="42" r="2.2" fill="#27160c" />
      <circle cx="55" cy="42" r="2.2" fill="#27160c" />
      <circle cx="36" cy="47" r="3" fill="#fb7185" opacity="0.55" />
      <circle cx="60" cy="47" r="3" fill="#fb7185" opacity="0.55" />
      <ellipse cx="48" cy="46.5" rx="3.2" ry="2.2" fill="#3e200e" />
      <path d="M44 50.5 Q48 54 52 50.5" fill="none" stroke="#3e200e" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function SceneGreetingCard({ config, onReplay }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleCard = () => {
    const next = !isOpen;
    setIsOpen(next);
    soundEngine.playCardOpen(next);

    if (next) {
      setTimeout(() => {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#c084fc', '#f472b6', '#fde047', '#ffffff'],
        });
      }, 220);
    }
  };

  const triggerFireworks = (e) => {
    e.stopPropagation();
    soundEngine.playGiftReveal();
    confetti({
      particleCount: 110,
      spread: 95,
      origin: { y: 0.55 },
      colors: ['#ec4899', '#facc15', '#a855f7', '#38bdf8', '#ffffff'],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center select-none w-full max-w-md px-4"
    >
      {/* Heading */}
      <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-white">
        {config.cardHeadingPrefix}{' '}
        <span className="bg-gradient-to-r from-pink-300 via-purple-300 to-amber-200 bg-clip-text text-transparent">
          {config.recipientName}
        </span>
      </h2>
      <p className="mt-1.5 text-sm text-slate-400 font-medium">
        {isOpen ? 'Tap card to close' : config.cardSubtitle}
      </p>

      {/* 3D Book-style Greeting Card */}
      <div className="mt-6 perspective-1400 w-[274px] sm:w-[298px] h-[386px] sm:h-[410px] relative">
        <div
          role="button"
          tabIndex={0}
          onClick={toggleCard}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleCard();
            }
          }}
          className="relative w-full h-full preserve-3d cursor-pointer focus:outline-none"
        >
          {/* RIGHT BASE PAGE (Inside Letter) */}
          <div
            className="absolute inset-0 rounded-[20px] p-2.5 shadow-[0_26px_65px_rgba(0,0,0,0.75)]"
            style={{
              background: 'linear-gradient(145deg, #a78bfa 0%, #8b5cf6 100%)',
            }}
          >
            <div className="w-full h-full rounded-[14px] bg-[#fcfaf5] p-5 sm:p-6 flex flex-col justify-between text-left relative overflow-hidden shadow-inner">
              {/* Subtle left spine crease shadow */}
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-purple-900/15 to-transparent" />

              <div
                className="letter-scroll overflow-y-auto pr-1 space-y-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-slate-700 font-medium"
                onClick={(e) => {
                  // Allow scrolling without accidentally toggling if user drags, keep click simple
                  if (isOpen) e.stopPropagation();
                }}
              >
                {config.letterParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <p className="pt-1 font-semibold text-purple-700">
                  {config.letterClosing}
                </p>
              </div>

              <div className="pt-3 mt-2 border-t border-purple-200/70 flex items-center justify-between text-[11px] font-semibold text-purple-500">
                <span>Happy New Year {config.year}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleCard();
                  }}
                  className="underline decoration-purple-300 hover:text-purple-700"
                >
                  Close card
                </button>
              </div>
            </div>
          </div>

          {/* HINGED FRONT COVER (Swings open in 3D on the left edge) */}
          <motion.div
            animate={{
              rotateY: isOpen ? -158 : 0,
            }}
            transition={{
              type: 'spring',
              stiffness: 110,
              damping: 18,
              mass: 1.05,
            }}
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
            }}
            className="absolute inset-0 rounded-[20px] z-20"
          >
            {/* FRONT FACE OF COVER */}
            <div
              className="absolute inset-0 backface-hidden rounded-[20px] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
              style={{
                background: 'linear-gradient(155deg, #ab92f2 0%, #8e70e4 100%)',
              }}
            >
              {/* Left spine strip */}
              <div className="absolute left-0 top-0 bottom-0 w-3.5 rounded-l-[20px] bg-black/15" />

              {/* Cream Inner Cover Card */}
              <div className="w-full h-full rounded-[14px] bg-[#fdfbf6] px-4 pt-2 pb-4 flex flex-col items-center justify-between relative overflow-hidden shadow-inner">
                {/* Festive Bunting Banner */}
                <BuntingFlags />

                {/* Main Title */}
                <div className="flex flex-col items-center -mt-1">
                  <span className="text-[28px] sm:text-[31px] font-extrabold tracking-wide text-[#242031] leading-[1.08]">
                    {config.cardCoverLine1}
                  </span>
                  <span className="text-[28px] sm:text-[31px] font-extrabold tracking-wide text-[#242031] leading-[1.08]">
                    {config.cardCoverLine2}
                  </span>
                  <span className="mt-0.5 text-[42px] sm:text-[46px] font-extrabold tracking-tight text-[#f59e0b] leading-none drop-shadow-[0_2px_0_rgba(180,83,9,0.2)]">
                    {config.year}
                  </span>
                </div>

                {/* Cute Snowman & Teddy Bear */}
                <div className="w-full flex items-end justify-between px-1 pt-2">
                  <CuteSnowmanSvg />
                  <CuteTeddyBearSvg />
                </div>
              </div>
            </div>

            {/* INSIDE LEFT COVER (Visible when swung open!) */}
            <div
              className="absolute inset-0 backface-hidden rounded-[20px] p-4 flex flex-col items-center justify-center"
              style={{
                transform: 'rotateY(180deg)',
                background: 'linear-gradient(155deg, #987ce8 0%, #7c5fd4 100%)',
              }}
            >
              <div className="w-full h-full rounded-[14px] border-2 border-dashed border-white/30 flex flex-col items-center justify-center p-5 text-white/90">
                <span className="text-3xl mb-2">✨</span>
                <p className="font-hand text-2xl text-center">
                  Cheers to {config.year}!
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Action Controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-7 flex items-center gap-3"
      >
        <button
          type="button"
          onClick={triggerFireworks}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-pink-200 bg-pink-500/15 hover:bg-pink-500/25 border border-pink-400/30 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-pink-300" />
          <span>Celebrate {config.year}</span>
        </button>

        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-300 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay</span>
        </button>
      </motion.div>
    </motion.div>
  );
}
