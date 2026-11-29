import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, SlidersHorizontal } from 'lucide-react';
import { defaultConfig } from './config/newYearConfig';
import { soundEngine } from './utils/soundEngine';
import StarfieldBackground from './components/StarfieldBackground';
import SceneHoldHeart from './components/SceneHoldHeart';
import SceneDistractions from './components/SceneDistractions';
import SceneGoldenTicket from './components/SceneGoldenTicket';
import SceneMoments from './components/SceneMoments';
import SceneGreetingCard from './components/SceneGreetingCard';
import PersonalizeModal from './components/PersonalizeModal';

const STORAGE_KEY = 'new_year_2027_config_v1';

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultConfig;
    return { ...defaultConfig, ...JSON.parse(raw), moments: defaultConfig.moments };
  } catch {
    return defaultConfig;
  }
}

export default function App() {
  // Scenes: 0 = Hold Heart, 1 = Distractions, 2 = Golden Ticket, 3 = Moments, 4 = Greeting Card
  const [scene, setScene] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [config, setConfig] = useState(loadConfig);
  const [showPersonalize, setShowPersonalize] = useState(false);

  const handleToggleSound = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleSaveConfig = (nextConfig) => {
    setConfig(nextConfig);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextConfig));
    } catch {
      // ignore storage errors
    }
  };

  const handleResetConfig = () => {
    setConfig(defaultConfig);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleReplay = () => {
    soundEngine.playPolaroidFlip();
    setScene(0);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <StarfieldBackground />

      {/* Top Subtle Floating Controls */}
      <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setShowPersonalize(true)}
          title="Personalize message"
          aria-label="Personalize message"
          className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 backdrop-blur-md flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleToggleSound}
          title={isMuted ? 'Unmute sound' : 'Mute sound'}
          aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
          className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 backdrop-blur-md flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-slate-400" />
          ) : (
            <Volume2 className="w-4 h-4 text-pink-300" />
          )}
        </button>
      </div>

      {/* Subtle Step Progress Indicator */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5">
        {[0, 1, 2, 3, 4].map((idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Step ${idx + 1}`}
            onClick={() => setScene(idx)}
            className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
              scene === idx
                ? 'w-5 bg-pink-400/90'
                : idx < scene
                ? 'w-2 bg-pink-400/40 hover:bg-pink-400/70'
                : 'w-2 bg-white/15 hover:bg-white/30'
            }`}
          />
        ))}
      </div>

      {/* Main Centered Scene Stage */}
      <main className="relative z-10 w-full flex items-center justify-center py-14">
        <AnimatePresence mode="wait">
          {scene === 0 && (
            <SceneHoldHeart
              key="scene-0"
              config={config}
              onComplete={() => setScene(1)}
            />
          )}
          {scene === 1 && (
            <SceneDistractions
              key="scene-1"
              config={config}
              onComplete={() => setScene(2)}
            />
          )}
          {scene === 2 && (
            <SceneGoldenTicket
              key="scene-2"
              config={config}
              onComplete={() => setScene(3)}
            />
          )}
          {scene === 3 && (
            <SceneMoments
              key="scene-3"
              config={config}
              onComplete={() => setScene(4)}
            />
          )}
          {scene === 4 && (
            <SceneGreetingCard
              key="scene-4"
              config={config}
              onReplay={handleReplay}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Subtle Bottom Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        className="fixed bottom-3 left-1/2 -translate-x-1/2 z-20 text-[11px] tracking-widest uppercase text-slate-500 pointer-events-none"
      >
        New Year {config.year} ✨
      </motion.footer>

      <PersonalizeModal
        isOpen={showPersonalize}
        onClose={() => setShowPersonalize(false)}
        config={config}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
      />
    </div>
  );
}
