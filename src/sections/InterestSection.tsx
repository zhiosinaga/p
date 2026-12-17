import {AnimatePresence, motion, PanInfo} from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Music2,
  Network,
} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {ResilientImage} from '../components/ResilientImage';
import {SectionHeader} from '../components/SectionHeader';
import {InterestCategoryId, interestsData} from '../data/interests.data';
import {useReducedMotionSafe} from '../hooks/useReducedMotionSafe';

interface InterestSectionProps {
  selectedInterestId: InterestCategoryId | null;
  onSelectInterest: (id: InterestCategoryId) => void;
}

function CategoryIcon({id}: {id: InterestCategoryId}) {
  switch (id) {
    case 'technology':
      return <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'networking':
      return <Network className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'music':
      return <Music2 className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'other':
      return <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />;
  }
}

function wrapIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

const APPLE_SHARED_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export function InterestSection({
  selectedInterestId,
  onSelectInterest,
}: InterestSectionProps) {
  const prefersReduced = useReducedMotionSafe();
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [stride, setStride] = useState(408);
  const didDragRef = useRef(false);

  const total = interestsData.length;
  const activeModIndex = wrapIndex(virtualIndex, total);

  // Sync centered slide when switching category inside the detail overlay
  useEffect(() => {
    if (!selectedInterestId) return;
    const targetIdx = interestsData.findIndex((item) => item.id === selectedInterestId);
    if (targetIdx === -1 || targetIdx === activeModIndex) return;

    const diff = targetIdx - activeModIndex;
    const wrappedDiff =
      diff > total / 2 ? diff - total : diff < -total / 2 ? diff + total : diff;
    setDirection(wrappedDiff >= 0 ? 1 : -1);
    setVirtualIndex((prev) => prev + wrappedDiff);
  }, [selectedInterestId, activeModIndex, total]);

  // Responsive horizontal stride for mobile & desktop
  useEffect(() => {
    const updateStride = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setStride(282);
      } else if (width < 1024) {
        setStride(360);
      } else {
        setStride(408);
      }
    };
    updateStride();
    window.addEventListener('resize', updateStride);
    return () => window.removeEventListener('resize', updateStride);
  }, []);

  const goNext = useCallback(() => {
    setDirection(1);
    setVirtualIndex((prev) => prev + 1);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setVirtualIndex((prev) => prev - 1);
  }, []);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (Math.abs(info.offset.x) > 10) {
      didDragRef.current = true;
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    }
    if (info.offset.x < -45 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const offsets = [-1, 0, 1];

  return (
    <section
      id="interests"
      className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/[0.06] overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          align="center"
          title="Hal yang membentuk fokus sehari-hari."
          subtitle="Geser antar kategori dan buka kartu di tengah untuk membaca deskripsi lengkap serta melihat fotonya."
        />

        {/* Centered Carousel Stage */}
        <div className="relative mt-12">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Minat sebelumnya"
            className="inline-flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full liquid-glass-nav text-[#F5F5F7] hover:bg-white/15 transition-colors absolute left-1 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 z-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Minat berikutnya"
            className="inline-flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full liquid-glass-nav text-[#F5F5F7] hover:bg-white/15 transition-colors absolute right-1 sm:right-3 md:right-4 top-1/2 -translate-y-1/2 z-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Soft side fade vignettes */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050505] to-transparent z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050505] to-transparent z-20"
          />

          {/* Interactive Draggable Viewport */}
          <motion.div
            drag={prefersReduced || selectedInterestId !== null ? false : 'x'}
            dragDirectionLock
            dragConstraints={{left: 0, right: 0}}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            className="relative h-[420px] sm:h-[445px] w-full overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none"
          >
            <AnimatePresence initial={false} custom={direction}>
              {offsets.map((offset) => {
                const slotVirtualIdx = virtualIndex + offset;
                const dataIdx = wrapIndex(slotVirtualIdx, total);
                const category = interestsData[dataIdx];
                const isCenter = offset === 0;
                const isExpanded = isCenter && selectedInterestId === category.id;

                const targetX = offset * stride;
                const targetScale = isCenter ? 1 : 0.88;
                const targetOpacity = isExpanded ? 0 : isCenter ? 1 : 0.45;

                return (
                  <motion.div
                    key={slotVirtualIdx}
                    custom={direction}
                    initial={
                      prefersReduced
                        ? {opacity: targetOpacity, x: targetX, scale: targetScale}
                        : {
                            opacity: 0,
                            x: (offset + direction) * stride,
                            scale: 0.82,
                          }
                    }
                    animate={{
                      opacity: targetOpacity,
                      x: targetX,
                      scale: targetScale,
                    }}
                    exit={
                      prefersReduced
                        ? {opacity: 0}
                        : {
                            opacity: 0,
                            x: (offset - direction) * stride,
                            scale: 0.82,
                          }
                    }
                    transition={
                      prefersReduced
                        ? {duration: 0.12}
                        : {
                            type: 'spring',
                            stiffness: 260,
                            damping: 28,
                            mass: 0.85,
                          }
                    }
                    style={{zIndex: isCenter ? 15 : 5}}
                    className="absolute w-[264px] sm:w-[336px] lg:w-[372px]"
                  >
                    <motion.button
                      type="button"
                      layoutId={
                        isCenter && !prefersReduced
                          ? 'interest-active-shell'
                          : undefined
                      }
                      transition={APPLE_SHARED_SPRING}
                      onClick={() => {
                        if (didDragRef.current) return;
                        if (isCenter) {
                          onSelectInterest(category.id);
                        } else if (offset > 0) {
                          goNext();
                        } else {
                          goPrev();
                        }
                      }}
                      aria-label={
                        isCenter
                          ? `Buka halaman detail ${category.label}`
                          : `Pilih ${category.label}`
                      }
                      className={`group w-full text-left rounded-2xl bg-gradient-to-br from-[#16171D]/95 via-[#0D0E12]/95 to-[#090A0D]/95 border p-2.5 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_50px_-20px_rgba(0,0,0,0.85)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                        isCenter
                          ? 'border-white/20'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                    >
                      <motion.div
                        layoutId={
                          isCenter && !prefersReduced
                            ? 'interest-active-media'
                            : undefined
                        }
                        transition={APPLE_SHARED_SPRING}
                        className="relative w-full h-52 sm:h-56 rounded-[14px] overflow-hidden bg-[#0A0A0D]"
                      >
                        <ResilientImage
                          src={category.image}
                          alt={category.imageAlt || category.label}
                          loading="eager"
                          fallbackTitle={category.label}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                        />
                        <div className="absolute left-3.5 bottom-3.5 inline-flex items-center gap-2 text-xs font-medium text-[#F5F5F7]">
                          <CategoryIcon id={category.id} />
                          <span>{category.label}</span>
                        </div>
                      </motion.div>

                      <div className="p-3.5 sm:p-4 flex flex-col justify-between gap-3.5">
                        <div>
                          <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F7] leading-snug text-balance line-clamp-2">
                            {category.headline}
                          </h3>
                          <p className="mt-2 text-xs sm:text-sm text-[#98989F] leading-relaxed line-clamp-2">
                            {category.summary}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs font-medium text-[#D4D4D8] group-hover:text-white transition-colors">
                          <span>{isCenter ? 'Buka Halaman' : 'Pilih'}</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </motion.button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Minimalist Centered Slide Progress Indicators */}
          <div
            role="tablist"
            aria-label="Slide minat pribadi"
            className="mt-4 flex items-center justify-center gap-2"
          >
            {interestsData.map((category, idx) => {
              const isActive = idx === activeModIndex;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Tampilkan ${category.label}`}
                  onClick={() => {
                    const diff = idx - activeModIndex;
                    if (diff === 0) return;
                    const wrappedDiff =
                      diff > total / 2
                        ? diff - total
                        : diff < -total / 2
                          ? diff + total
                          : diff;
                    setDirection(wrappedDiff >= 0 ? 1 : -1);
                    setVirtualIndex((prev) => prev + wrappedDiff);
                  }}
                  className="py-2 px-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-full"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-[#F5F5F7]'
                        : 'w-2 bg-white/25 group-hover:bg-white/45'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
