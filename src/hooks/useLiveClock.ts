import {useEffect, useState} from 'react';

export type TimeFormat = '24h' | '12h';

interface LiveClockState {
  formattedTime: string;
  formattedDate: string;
  timeZoneLabel: string;
}

export function useLiveClock(format: TimeFormat, showSeconds = true): LiveClockState {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const formattedTime = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: showSeconds ? '2-digit' : undefined,
    hour12: format === '12h',
  }).format(now);

  const formattedDate = new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(now);

  let timeZoneLabel = 'Lokal';
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const shortPart = new Intl.DateTimeFormat('id-ID', {
      timeZoneName: 'short',
    })
      .formatToParts(now)
      .find((part) => part.type === 'timeZoneName')?.value;
    timeZoneLabel = tz ? `${tz}${shortPart ? ` (${shortPart})` : ''}` : shortPart || 'Lokal';
  } catch {
    timeZoneLabel = 'Lokal';
  }

  return {
    formattedTime,
    formattedDate,
    timeZoneLabel,
  };
}
