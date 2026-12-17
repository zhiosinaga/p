import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {SectionHeader} from '../components/SectionHeader';
import {SocialIcon} from '../components/SocialIcons';
import {contactConfig} from '../config/contact.config';
import {useReducedMotionSafe} from '../hooks/useReducedMotionSafe';

export function ContactSection() {
  const prefersReduced = useReducedMotionSafe();

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          title={contactConfig.heading}
          subtitle={contactConfig.subtitle}
        />

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {contactConfig.items.map((item, idx) => (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={prefersReduced ? {opacity: 1} : {opacity: 0, y: 8}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.35,
                delay: prefersReduced ? 0 : Math.min(idx * 0.03, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label={`${item.name} — ${item.accountName} (${item.appName})`}
              className="group rounded-xl liquid-glass-subtle hover:border-white/20 hover:bg-white/[0.06] transition-colors duration-150 px-3.5 py-3 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 text-[#F5F5F7] shrink-0">
                  <SocialIcon platform={item.icon} className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <h3 className="text-sm font-medium text-[#F5F5F7] leading-tight truncate">
                      {item.name}
                    </h3>
                    <span className="text-[11px] text-[#7C7C84] shrink-0">
                      · {item.appName}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono-tabular text-[11px] text-[#A1A1AA] truncate">
                    {item.accountName}
                  </p>
                </div>
              </div>

              <ArrowUpRight
                className="w-4 h-4 text-[#7C7C84] group-hover:text-[#F5F5F7] transition-colors shrink-0"
                aria-hidden="true"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
