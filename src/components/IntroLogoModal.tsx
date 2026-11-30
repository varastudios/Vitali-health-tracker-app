import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { VitaliLogo } from './Artworks';

interface IntroLogoModalProps {
  open: boolean;
  onClose: () => void;
}

export const IntroLogoModal: React.FC<IntroLogoModalProps> = ({ open, onClose }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!open) {
      setProgress(0);
      return;
    }

    const start = Date.now();
    const duration = 4200;

    const frame = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(frame);
        onClose();
      }
    }, 35);

    return () => clearInterval(frame);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241014]/45 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to Vitali"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.84, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-[34px] bg-gradient-to-b from-[#FFF9FA] via-[#FFFFFF] to-[#FDF2F4] border border-[#F7DADF] shadow-[0_28px_70px_rgba(173,16,36,0.22)] p-8 text-center overflow-hidden"
          >
            {/* Soft ambient glow circles */}
            <div
              className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-[#EF1F4A]/10 blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-[#AD1024]/10 blur-2xl"
              aria-hidden="true"
            />

            {/* Live animated logo showcase */}
            <div className="relative mx-auto w-36 h-36 flex items-center justify-center mb-5">
              {/* Radiating pulse ripples */}
              <span
                className="absolute inset-2 rounded-[36px] border-2 border-[#EF1F4A]/30 animate-ripple"
                aria-hidden="true"
              />
              <span
                className="absolute inset-2 rounded-[36px] border-2 border-[#EF1F4A]/20 animate-ripple"
                style={{ animationDelay: '0.85s' }}
                aria-hidden="true"
              />

              {/* Orbiting cute sparkles */}
              <motion.div
                animate={{ y: [-3, 3, -3], rotate: [0, 12, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-1 right-2 text-[#EF1F4A]"
                aria-hidden="true"
              >
                <Sparkles className="w-5 h-5 fill-[#EF1F4A]/30" />
              </motion.div>
              <motion.div
                animate={{ y: [3, -3, 3], scale: [0.9, 1.15, 0.9] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute bottom-2 left-2 text-[#F4728D]"
                aria-hidden="true"
              >
                <Sparkles className="w-4 h-4 fill-[#F4728D]/30" />
              </motion.div>

              {/* Beating Vitali Heart Logo */}
              <motion.div
                initial={{ scale: 0.6, rotate: -8 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
                className="relative z-10 animate-heartbeat"
              >
                <VitaliLogo
                  size="xl"
                  className="shadow-[0_14px_34px_rgba(239,31,74,0.28)] ring-4 ring-white"
                />
              </motion.div>
            </div>

            {/* Live ECG Pulse Ribbon */}
            <div className="mx-auto w-44 h-8 mb-3 flex items-center justify-center">
              <svg viewBox="0 0 180 32" className="w-full h-full overflow-visible" aria-hidden="true">
                <path
                  d="M0 16 L45 16 L58 16 L67 6 L76 26 L85 4 L95 23 L103 16 L180 16"
                  fill="none"
                  stroke="#FAD6DC"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M0 16 L45 16 L58 16 L67 6 L76 26 L85 4 L95 23 L103 16 L180 16"
                  fill="none"
                  stroke="#EF1F4A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-ecg-flow"
                />
              </svg>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#AD1024] mb-1.5">
                <Heart className="w-3.5 h-3.5 fill-[#EF1F4A] text-[#EF1F4A]" />
                <span>Live Pulse Ready</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#1D1819]">
                Vitali<span className="text-[#EF1F4A]">.</span>
              </h2>
              <p className="mt-2 text-sm text-[#6E6062] leading-relaxed max-w-[260px] mx-auto">
                Your warm daily rhythm for heart telemetry, joyful nourishment, and mindful movement.
              </p>
            </motion.div>

            {/* Quick synchronized highlights */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-5 flex items-center justify-center gap-3 text-xs font-medium text-[#6E6062]"
            >
              <span>88 Wellness</span>
              <span aria-hidden="true">·</span>
              <span>64 BPM</span>
              <span aria-hidden="true">·</span>
              <span>18d Streak</span>
            </motion.div>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              onClick={onClose}
              className="mt-6 w-full min-h-[46px] rounded-2xl bg-[#AD1024] hover:bg-[#930C1E] active:scale-[0.98] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(173,16,36,0.28)] transition-all cursor-pointer"
            >
              <span>Step Into Your Day</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            {/* Subtle smooth auto-enter timer bar */}
            <div className="mt-4 h-1 w-full rounded-full bg-[#F5E4E6] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#EF1F4A] to-[#AD1024] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
