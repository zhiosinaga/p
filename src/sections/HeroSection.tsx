import {motion, useScroll, useTransform} from 'motion/react';
import {ArrowDownRight} from 'lucide-react';
import {useRef} from 'react';
import {ResilientImage} from '../components/ResilientImage';
import {profileConfig} from '../config/profile.config';
import {siteConfig} from '../config/site.config';
import {useReducedMotionSafe} from '../hooks/useReducedMotionSafe';
import {scrollToSection} from '../utils/scroll';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotionSafe();

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const visualY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 48]);
  const visualScale = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [1, 1.05]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative pt-10 pb-20 sm:pt-16 sm:pb-28 px-4 sm:px-6 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Identity Column */}
          <motion.div
            initial={prefersReduced ? {opacity: 1} : {opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-center py-2 lg:py-6"
          >
            <h1 className="text-[clamp(2.65rem,5.6vw,4.5rem)] font-semibold tracking-tight leading-[1.05] text-[#F5F5F7] text-balance">
              {profileConfig.moniker}
            </h1>

            <p className="mt-4 font-editorial italic text-2xl sm:text-3xl text-[#D4D4D8] leading-snug max-w-xl text-balance">
              {profileConfig.headline}
            </p>

            <p className="mt-6 text-base sm:text-[17px] text-[#98989F] leading-relaxed max-w-[60ch]">
              {profileConfig.heroDescription}
            </p>

            <div className="mt-9 flex items-center">
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-[#F5F5F7] text-[#050505] text-sm font-semibold hover:bg-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <span>Klik Saya</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Right Liquid Glass Visual Anchor */}
          <motion.div
            initial={prefersReduced ? {opacity: 1} : {opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-3xl liquid-glass p-2.5 overflow-hidden flex">
              <div className="relative w-full h-full rounded-[18px] overflow-hidden bg-[#09090B]">
                <motion.div
                  style={{y: visualY, scale: visualScale}}
                  className="w-full h-full"
                >
                  <ResilientImage
                    src={siteConfig.heroVisual}
                    alt="Karya kaca cair gelap untuk PAJACK"
                    loading="eager"
                    fallbackTitle="PAJACK"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Measured scrim & quiet caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between text-xs text-[#D4D4D8]">
                  <span>Identitas Personal</span>
                  <span className="text-[#98989F]">Logo</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
