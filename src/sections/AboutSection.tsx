import {motion} from 'motion/react';
import {GlassSurface} from '../components/GlassSurface';
import {ResilientImage} from '../components/ResilientImage';
import {SectionHeader} from '../components/SectionHeader';
import {profileConfig} from '../config/profile.config';
import {useReducedMotionSafe} from '../hooks/useReducedMotionSafe';

export function AboutSection() {
  const prefersReduced = useReducedMotionSafe();

  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          title="Ruang jujur di balik sebuah nama."
          subtitle="Dibangun untuk berbagi karakter, rasa ingin tahu, dan sudut pandang pribadi."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Portrait Frame */}
          <motion.div
            initial={prefersReduced ? {opacity: 1} : {opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col"
          >
            <GlassSurface className="p-2.5 flex-1 flex flex-col">
              <div className="relative flex-1 min-h-[340px] rounded-[14px] overflow-hidden bg-[#0A0A0D]">
                <ResilientImage
                  src={profileConfig.portraitImage}
                  alt={profileConfig.portraitAlt}
                  loading="lazy"
                  fallbackTitle={profileConfig.moniker}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                />
              </div>
            </GlassSurface>
          </motion.div>

          {/* Minimalist Editorial Bio */}
          <motion.div
            initial={prefersReduced ? {opacity: 1} : {opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-between gap-8"
          >
            <GlassSurface className="p-6 sm:p-9 space-y-6">
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7]">
                {profileConfig.fullName}
              </h3>

              <figure className="space-y-2">
                <blockquote className="font-editorial italic text-xl sm:text-2xl text-[#E4E4E7] leading-relaxed">
                  “{profileConfig.shortBio}”
                </blockquote>
                <figcaption className="text-xs font-medium tracking-wide text-[#98989F]">
                  — {profileConfig.quoteAuthor}
                </figcaption>
              </figure>

              <div className="h-px bg-white/10" />

              <div className="space-y-4 text-sm sm:text-[15px] text-[#B4B4BC] leading-relaxed">
                <p>{profileConfig.personalIntro}</p>
                <p>{profileConfig.backgroundNotes}</p>
                <p>{profileConfig.additionalNotes}</p>
              </div>
            </GlassSurface>

            {/* Clean unboxed editorial facts strip */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 px-2">
              {profileConfig.facts.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <dt className="text-xs text-[#98989F]">{fact.label}</dt>
                  <dd className="text-sm font-medium text-[#F5F5F7]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
