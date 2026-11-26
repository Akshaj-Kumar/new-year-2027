import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Ticket, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEngine } from '../utils/soundEngine';

export default function SceneGoldenTicket({ config, onComplete }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [claimed, setClaimed] = useState(false);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 12,
      rotateY: x * 14,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  const handleClaim = () => {
    if (claimed) return;
    setClaimed(true);
    soundEngine.playTicketClaim();

    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#fde047', '#facc15', '#eab308', '#fef08a', '#ffffff'],
    });

    setTimeout(() => {
      onComplete();
    }, 450);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -16 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center select-none w-full max-w-md px-4"
    >
      {/* 3D Tilt Wrapper */}
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
          scale: claimed ? 1.04 : 1,
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full max-w-[338px] sm:max-w-[360px]"
      >
        {/* Outer gold glow */}
        <div
          className="absolute -inset-1.5 rounded-[26px] blur-xl opacity-35 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, rgba(250,204,21,0.55), rgba(234,179,8,0.15), rgba(254,240,138,0.5))',
          }}
        />

        {/* Ticket Body */}
        <div
          className="relative rounded-[22px] p-[2px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.8)]"
          style={{
            background:
              'linear-gradient(135deg, #fef08a 0%, #eab308 45%, #a16207 75%, #fde047 100%)',
          }}
        >
          <div className="relative rounded-[20px] bg-[#141218] px-6 py-7 overflow-hidden">
            {/* Warm inner radial glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 25%, rgba(250, 204, 21, 0.14) 0%, transparent 65%)',
              }}
            />

            {/* Diagonal shimmer sweep */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div
                className="w-1/2 h-full animate-shimmer-sweep opacity-20"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(254,240,138,0.75), transparent)',
                }}
              />
            </div>

            {/* Inner dashed border */}
            <div className="pointer-events-none absolute inset-2.5 rounded-[14px] border border-dashed border-amber-400/35" />

            {/* Left & Right Semi-circular Ticket Notches */}
            <div className="absolute -left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#09040e] border-2 border-amber-400/80 z-20" />
            <div className="absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#09040e] border-2 border-amber-400/80 z-20" />

            {/* Top Section */}
            <div className="relative z-10 flex flex-col items-center pb-5">
              <motion.div
                animate={{ rotate: [0, -4, 4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-600 flex items-center justify-center shadow-[0_0_20px_rgba(250,204,21,0.45)]"
              >
                <Ticket className="w-5 h-5 text-[#1a1405] stroke-[2.3]" />
              </motion.div>

              <h2 className="mt-3.5 text-[24px] sm:text-[26px] font-extrabold tracking-[0.14em] gold-gradient-text drop-shadow-[0_2px_10px_rgba(234,179,8,0.25)]">
                {config.ticketTitle}
              </h2>
            </div>

            {/* Perforated Center Divider */}
            <div className="relative z-10 my-1 border-t-2 border-dashed border-amber-400/35" />

            {/* Bottom Section */}
            <div className="relative z-10 pt-5 flex flex-col items-center">
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-slate-300 uppercase">
                {config.ticketSubtitle}
              </p>

              <p className="mt-3 text-base sm:text-lg italic font-serif text-amber-100/95 tracking-wide">
                {config.ticketQuote}
              </p>

              <p className="mt-4 text-[11px] text-slate-400 tracking-wide">
                {config.ticketExpiry}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Claim Ticket CTA */}
      <motion.button
        type="button"
        onClick={handleClaim}
        whileHover={{ scale: 1.05, y: -1 }}
        whileTap={{ scale: 0.96 }}
        className="mt-8 inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-amber-100 bg-white/[0.06] hover:bg-amber-400/15 border border-amber-300/25 hover:border-amber-300/55 shadow-[0_8px_24px_rgba(0,0,0,0.4)] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
      >
        <span>{config.ticketCta}</span>
        <ChevronRight className="w-4 h-4 text-amber-300" />
      </motion.button>
    </motion.div>
  );
}
