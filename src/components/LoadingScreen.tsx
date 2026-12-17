import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {siteConfig} from '../config/site.config';
import {useReducedMotionSafe} from '../hooks/useReducedMotionSafe';
import {BrandMark} from './BrandMark';
import {ResilientImage} from './ResilientImage';

interface LoadingScreenProps {
  onComplete?: () => void;
}

export function LoadingScreen({onComplete}: LoadingScreenProps) {
  const prefersReduced = useReducedMotionSafe();
  const [phase, setPhase] = useState<'apart' | 'united' | 'expand' | 'done'>('apart');

  const [leftImage, rightImage] = siteConfig.loadingImages;

  useEffect(() => {
    if (prefersReduced) {
      const doneTimer = window.setTimeout(() => {
        setPhase('done');
        onComplete?.();
      }, 220);
      return () => window.clearTimeout(doneTimer);
    }

    const totalMs = siteConfig.loadingDurationMs;
    const uniteTimer = window.setTimeout(() => {
      setPhase('united');
    }, 320);

    const expandTimer = window.setTimeout(() => {
      setPhase('expand');
    }, Math.round(totalMs * 0.62));

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, totalMs);

    return () => {
      window.clearTimeout(uniteTimer);
      window.clearTimeout(expandTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, prefersReduced]);

  const isVisible = phase !== 'done';
  const isApart = phase === 'apart';
  const isUnited = phase === 'united';
  const isExpanding = phase === 'expand';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="pajack-loading"
          initial={{opacity: 1}}
          exit={{
            opacity: 0,
            scale: prefersReduced ? 1 : 1.1,
          }}
          transition={{duration: prefersReduced ? 0.14 : 0.55, ease: [0.16, 1, 0.3, 1]}}
          aria-label="Memuat PAJACK"
          aria-live="polite"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] px-6 overflow-hidden"
        >
          {/* Ambient silver spotlight behind the two visuals */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: isExpanding ? 0.65 : isUnited ? 0.45 : 0.2,
              scale: isExpanding ? 1.8 : 1.1,
            }}
            transition={{duration: 0.85, ease: [0.16, 1, 0.3, 1]}}
            className="pointer-events-none absolute w-80 h-80 rounded-full bg-white/15 blur-[110px]"
          />

          <div className="relative flex flex-col items-center">
            {/* Stage container that expands smoothly once images unite */}
            <motion.div
              animate={
                prefersReduced
                  ? {scale: 1, opacity: 1}
                  : isExpanding
                    ? {scale: 2.25, opacity: 0.95}
                    : {scale: 1, opacity: 1}
              }
              transition={{duration: 0.95, ease: [0.16, 1, 0.3, 1]}}
              className="relative flex items-center justify-center"
            >
              {/* Unified outer frame locking together via compositor transform */}
              <div className="relative flex items-center justify-center">
                {/* Left Image Panel */}
                <motion.div
                  initial={
                    prefersReduced
                      ? {x: 0, opacity: 1, scale: 1}
                      : {x: -68, rotate: -5, scale: 0.9, opacity: 0}
                  }
                  animate={
                    prefersReduced
                      ? {x: 0, opacity: 1, scale: 1}
                      : {
                          x: isApart ? -18 : 0,
                          rotate: isApart ? -3 : 0,
                          scale: isApart ? 0.95 : 1,
                          opacity: 1,
                        }
                  }
                  transition={{duration: 0.95, ease: [0.16, 1, 0.3, 1]}}
                  className={`relative w-36 h-44 sm:w-44 sm:h-52 p-1.5 liquid-glass overflow-hidden transition-[border-radius] duration-500 ${
                    isApart ? 'rounded-2xl' : 'rounded-l-2xl rounded-r-none border-r-0'
                  }`}
                >
                  <div
                    className={`w-full h-full overflow-hidden bg-[#0A0A0D] transition-[border-radius] duration-500 ${
                      isApart ? 'rounded-[11px]' : 'rounded-l-[11px] rounded-r-none'
                    }`}
                  >
                    <ResilientImage
                      src={leftImage}
                      alt="Visual PAJACK kiri"
                      loading="eager"
                      fallbackTitle="PAJACK"
                      className="w-full h-full object-cover brightness-110"
                    />
                  </div>
                </motion.div>

                {/* Right Image Panel */}
                <motion.div
                  initial={
                    prefersReduced
                      ? {x: 0, opacity: 1, scale: 1}
                      : {x: 68, rotate: 5, scale: 0.9, opacity: 0}
                  }
                  animate={
                    prefersReduced
                      ? {x: 0, opacity: 1, scale: 1}
                      : {
                          x: isApart ? 18 : 0,
                          rotate: isApart ? 3 : 0,
                          scale: isApart ? 0.95 : 1,
                          opacity: 1,
                        }
                  }
                  transition={{duration: 0.95, ease: [0.16, 1, 0.3, 1]}}
                  className={`relative w-36 h-44 sm:w-44 sm:h-52 p-1.5 liquid-glass overflow-hidden transition-[border-radius] duration-500 ${
                    isApart ? 'rounded-2xl' : 'rounded-r-2xl rounded-l-none border-l-0'
                  }`}
                >
                  <div
                    className={`w-full h-full overflow-hidden bg-[#0A0A0D] transition-[border-radius] duration-500 ${
                      isApart ? 'rounded-[11px]' : 'rounded-r-[11px] rounded-l-none'
                    }`}
                  >
                    <ResilientImage
                      src={rightImage}
                      alt="Visual PAJACK kanan"
                      loading="eager"
                      fallbackTitle="PAJACK"
                      className="w-full h-full object-cover brightness-110"
                    />
                  </div>
                </motion.div>

                {/* Specular vertical silver light flash at the seam when the 2 images unite */}
                <motion.div
                  aria-hidden="true"
                  initial={{opacity: 0, scaleY: 0.3}}
                  animate={{
                    opacity: isUnited ? [0, 0.95, 0.2] : 0,
                    scaleY: isUnited ? 1 : 0.3,
                  }}
                  transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
                  className="pointer-events-none absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-white to-transparent"
                />
              </div>
            </motion.div>

            {/* Brand mark & clean progress line */}
            <motion.div
              animate={{
                opacity: isExpanding ? 0 : 1,
                y: isExpanding ? 10 : 0,
              }}
              transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
              className="mt-8 flex flex-col items-center gap-4"
            >
              <BrandMark size="md" verified />

              <div className="w-40 h-[2px] rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{scaleX: 0}}
                  animate={{scaleX: 1}}
                  transition={{
                    duration: prefersReduced ? 0.2 : siteConfig.loadingDurationMs / 1000,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{transformOrigin: 'left'}}
                  className="h-full w-full bg-gradient-to-r from-zinc-500 via-white to-zinc-300"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
