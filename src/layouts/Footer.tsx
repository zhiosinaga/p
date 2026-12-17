import {Clock} from 'lucide-react';
import {useState} from 'react';
import {BrandMark} from '../components/BrandMark';
import {siteConfig} from '../config/site.config';
import {TimeFormat, useLiveClock} from '../hooks/useLiveClock';

export function Footer() {
  const [timeFormat, setTimeFormat] = useState<TimeFormat>(siteConfig.clock.defaultFormat);
  const {formattedTime, formattedDate, timeZoneLabel} = useLiveClock(
    timeFormat,
    siteConfig.clock.showSeconds,
  );
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-gradient-to-b from-[#060608] to-[#030304] pt-14 pb-10 px-4 sm:px-6 overflow-hidden">
      {/* Subtle architectural top silver reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10 pb-10 border-b border-white/[0.07]">
          {/* Brand & personal tagline */}
          <div className="space-y-3.5 max-w-md">
            <BrandMark size="md" />
            <p className="text-sm text-[#98989F] leading-relaxed">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Minimalist Liquid Glass Real-Time Clock */}
          <div className="liquid-glass-subtle rounded-2xl px-5 py-4 w-full md:w-auto md:min-w-[290px] space-y-2.5">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-[#98989F]">
                <Clock className="w-3.5 h-3.5 text-[#D4D4D8]" aria-hidden="true" />
                <span>{siteConfig.clock.locationLabel}</span>
              </span>

              {siteConfig.clock.allowToggle && (
                <div
                  role="group"
                  aria-label="Format waktu jam"
                  className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-white/[0.04] border border-white/[0.08]"
                >
                  <button
                    type="button"
                    onClick={() => setTimeFormat('24h')}
                    className={`px-2 py-0.5 text-[10px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      timeFormat === '24h'
                        ? 'bg-white/15 text-[#F5F5F7]'
                        : 'text-[#8E8E93] hover:text-[#F5F5F7]'
                    }`}
                  >
                    24H
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimeFormat('12h')}
                    className={`px-2 py-0.5 text-[10px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      timeFormat === '12h'
                        ? 'bg-white/15 text-[#F5F5F7]'
                        : 'text-[#8E8E93] hover:text-[#F5F5F7]'
                    }`}
                  >
                    12H
                  </button>
                </div>
              )}
            </div>

            <div className="font-mono-tabular text-2xl sm:text-[28px] font-medium tracking-tight text-[#F5F5F7] leading-none pt-0.5">
              {formattedTime}
            </div>

            <p className="text-[11px] text-[#8E8E93] truncate">
              {formattedDate} <span aria-hidden="true">·</span> {timeZoneLabel}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#7C7C84]">
          <p>
            &copy; {currentYear} {siteConfig.Asosiasi}. Hak cipta dilindungi.
          </p>
          <p>{siteConfig.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
