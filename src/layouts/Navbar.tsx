import {AnimatePresence, motion} from 'motion/react';
import {Compass, Home, Send, User, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {BrandMark} from '../components/BrandMark';
import {NavItem, siteConfig} from '../config/site.config';
import {useActiveSection} from '../hooks/useActiveSection';
import {useReducedMotionSafe} from '../hooks/useReducedMotionSafe';
import {scrollToSection} from '../utils/scroll';

const sectionIds: NavItem['id'][] = siteConfig.navItems.map((item) => item.id);

interface NavbarProps {
  activeOverride?: NavItem['id'];
  onNavigateSection?: (id: NavItem['id']) => void;
}

function NavIcon({id}: {id: NavItem['id']}) {
  switch (id) {
    case 'home':
      return <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'about':
      return <User className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'interests':
      return <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'contact':
      return <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
}

export function Navbar({activeOverride, onNavigateSection}: NavbarProps) {
  const observedSection = useActiveSection(sectionIds);
  const activeSection = activeOverride ?? observedSection;
  const prefersReduced = useReducedMotionSafe();
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!expanded) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setExpanded(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [expanded]);

  const handleNavigate = (id: NavItem['id']) => {
    setExpanded(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      scrollToSection(id);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 pt-3 pointer-events-none">
      <div className="mx-auto max-w-6xl flex justify-start">
        <div ref={containerRef} className="pointer-events-auto max-w-full">
          <motion.div
            layout
            transition={{
              duration: prefersReduced ? 0.08 : 0.32,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`liquid-glass-nav overflow-hidden ${
              expanded ? 'rounded-2xl md:rounded-full' : 'rounded-full'
            }`}
          >
            {!expanded ? (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                aria-expanded={false}
                aria-label="Buka menu navigasi PAJACK"
                className="px-3.5 h-9 flex items-center justify-center hover:bg-white/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-full"
              >
                <BrandMark size="xs" verified />
              </button>
            ) : (
              <div className="px-3.5 py-2 md:py-1.5 flex flex-col md:flex-row md:items-center gap-2.5 md:gap-4">
                {/* Header row inside expanded island */}
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    aria-label="Tutup menu navigasi"
                    className="py-1 px-1 rounded-full hover:opacity-85 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                  >
                    <BrandMark size="xs" verified />
                  </button>

                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    aria-label="Tutup menu navigasi"
                    className="md:hidden inline-flex items-center justify-center w-7 h-7 rounded-full text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden md:block w-px h-4 bg-white/15 shrink-0"
                />

                {/* Expanded navigation links with icons */}
                <AnimatePresence mode="wait">
                  <motion.nav
                    key="expanded-nav"
                    aria-label="Navigasi Utama"
                    initial={prefersReduced ? {opacity: 1} : {opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    transition={{duration: prefersReduced ? 0.05 : 0.18}}
                    className="flex flex-col md:flex-row md:items-center gap-1 md:gap-1.5"
                  >
                    {siteConfig.navItems.map((item) => {
                      const isActive = activeSection === item.id;
                      return (
                        <a
                          key={item.id}
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(item.id);
                          }}
                          aria-current={isActive ? 'page' : undefined}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl md:rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${
                            isActive
                              ? 'bg-white/15 text-[#F5F5F7]'
                              : 'text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.06]'
                          }`}
                        >
                          <NavIcon id={item.id} />
                          <span>{item.label}</span>
                        </a>
                      );
                    })}
                  </motion.nav>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="Tutup menu navigasi"
                  className="hidden md:inline-flex items-center justify-center w-7 h-7 rounded-full text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </header>
  );
}
