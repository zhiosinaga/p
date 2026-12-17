import {motion} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Cpu,
  Music2,
  Network,
  X,
} from 'lucide-react';
import {useEffect} from 'react';
import {ResilientImage} from '../components/ResilientImage';
import {SpotifyPreviewCard} from '../components/SpotifyPreviewCard';
import {InterestCategoryId, interestsData} from '../data/interests.data';
import {useReducedMotionSafe} from '../hooks/useReducedMotionSafe';

interface InterestDetailPageProps {
  interestId: InterestCategoryId;
  onBack: () => void;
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

const APPLE_SHARED_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export function InterestDetailPage({
  interestId,
  onBack,
  onSelectInterest,
}: InterestDetailPageProps) {
  const prefersReduced = useReducedMotionSafe();
  const currentIndex = interestsData.findIndex((item) => item.id === interestId);
  const category = interestsData[currentIndex >= 0 ? currentIndex : 0];
  const prevCategory =
    interestsData[(currentIndex - 1 + interestsData.length) % interestsData.length];
  const nextCategory = interestsData[(currentIndex + 1) % interestsData.length];

  // Lock background scroll cleanly without layout jump & support Escape key
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onBack]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={category.label}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain"
    >
      {/* Static blurred backdrop layer (animates opacity only — zero blur-scale lag) */}
      <motion.div
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={{duration: prefersReduced ? 0.1 : 0.22}}
        onClick={onBack}
        aria-hidden="true"
        className="fixed inset-0 bg-black/80 backdrop-blur-xl"
      />

      {/* Centered Scrollable Overlay Sheet */}
      <div
        onClick={onBack}
        className="relative min-h-full flex items-start sm:items-center justify-center p-3 sm:p-6 md:p-8"
      >
        <motion.article
          layoutId={prefersReduced ? undefined : 'interest-active-shell'}
          transition={
            prefersReduced ? {duration: 0.12} : APPLE_SHARED_SPRING
          }
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl rounded-3xl bg-gradient-to-br from-[#14151B]/[0.97] via-[#0B0C10]/[0.98] to-[#07070A]/[0.98] border border-white/[0.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_32px_90px_-20px_rgba(0,0,0,0.95)] p-3 sm:p-5 overflow-hidden my-4"
        >
          {/* Top bar: Back button + quick category tabs + Close */}
          <motion.div
            initial={prefersReduced ? {opacity: 1} : {opacity: 0, y: -4}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0}}
            transition={{duration: prefersReduced ? 0.08 : 0.2}}
            className="flex flex-wrap items-center justify-between gap-3 mb-3 sm:mb-4 px-1"
          >
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-[#F5F5F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembali</span>
            </button>

            <div className="flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/[0.08] overflow-x-auto max-w-full no-scrollbar">
              {interestsData.map((item) => {
                const active = item.id === category.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectInterest(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#F5F5F7] text-[#050505]'
                        : 'text-[#98989F] hover:text-[#F5F5F7]'
                    }`}
                  >
                    <CategoryIcon id={item.id} />
                    <span>{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onBack}
              aria-label="Tutup detail"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[#D4D4D8] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Shared Element Cover Photo */}
          <motion.div
            layoutId={prefersReduced ? undefined : 'interest-active-media'}
            transition={
              prefersReduced ? {duration: 0.12} : APPLE_SHARED_SPRING
            }
            className="relative aspect-[16/9] max-h-[380px] w-full rounded-2xl overflow-hidden bg-[#09090B]"
          >
            <ResilientImage
              src={category.image}
              alt={category.imageAlt || category.label}
              loading="eager"
              fallbackTitle={category.label}
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
            />
            <div className="absolute inset-x-5 bottom-4 flex items-center justify-between text-xs text-[#D4D4D8]">
              <span className="inline-flex items-center gap-2 font-medium text-[#F5F5F7]">
                <CategoryIcon id={category.id} />
                <span>{category.label}</span>
              </span>
            </div>
          </motion.div>

          {/* Expanded Details Content */}
          <motion.div
            key={category.id}
            initial={prefersReduced ? {opacity: 1} : {opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0}}
            transition={{
              duration: prefersReduced ? 0.08 : 0.24,
              delay: prefersReduced ? 0 : 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="px-2 sm:px-3 pt-6 pb-2"
          >
            {/* Full Title & Description */}
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F7] text-balance leading-[1.18]">
                {category.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#B4B4BC] leading-relaxed max-w-3xl">
                {category.summary}
              </p>
            </div>

            {/* Music Spotify Preview Player */}
            {category.id === 'music' && category.spotify && (
              <SpotifyPreviewCard spotify={category.spotify} />
            )}

            {/* Detailed Focus Areas */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {category.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#98989F] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                  {item.meta && (
                    <p className="text-[11px] text-[#7C7C84]">{item.meta}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Networking Topology Overview */}
            {category.id === 'networking' && (
              <div className="mt-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 sm:p-5">
                <p className="text-xs text-[#98989F] mb-3.5">
                  Fokus Topologi · Routing &amp; Segmentasi
                </p>
                <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular text-[#D4D4D8]">
                  <span className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10">
                    Fiber ISP
                  </span>
                  <span className="h-px flex-1 bg-white/20" aria-hidden="true" />
                  <span className="px-3 py-2 rounded-lg bg-white/[0.08] border border-white/20 text-[#F5F5F7]">
                    MikroTik Core
                  </span>
                  <span className="h-px flex-1 bg-white/20" aria-hidden="true" />
                  <span className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10">
                    VLAN
                  </span>
                </div>
              </div>
            )}

            {/* Bottom Prev / Next Interest Navigation */}
            <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectInterest(prevCategory.id)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#98989F] hover:text-[#F5F5F7] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{prevCategory.label}</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectInterest(nextCategory.id)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#98989F] hover:text-[#F5F5F7] transition-colors"
              >
                <span>{nextCategory.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.article>
      </div>
    </div>
  );
}
