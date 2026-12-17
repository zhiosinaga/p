interface BrandMarkProps {
  className?: string;
  showWordmark?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  verified?: boolean;
}

const sizeMap = {
  xs: {
    icon: 18,
    gap: 'gap-1.5',
    text: 'text-xs tracking-[0.12em]',
    badge: 13,
  },
  sm: {
    icon: 20,
    gap: 'gap-2',
    text: 'text-sm tracking-[0.12em]',
    badge: 14,
  },
  md: {
    icon: 24,
    gap: 'gap-2.5',
    text: 'text-base tracking-[0.12em]',
    badge: 16,
  },
  lg: {
    icon: 42,
    gap: 'gap-3.5',
    text: 'text-2xl sm:text-[26px] tracking-[0.16em]',
    badge: 20,
  },
};

export function BrandMark({
  className = '',
  showWordmark = true,
  size = 'md',
  verified = false,
}: BrandMarkProps) {
  const styles = sizeMap[size];

  return (
    <span className={`inline-flex items-center ${styles.gap} select-none ${className}`}>
      <img
        src= "https://files.catbox.moe/e77trs.png"
        width={styles.icon}
        height={styles.icon}
        className="shrink-0"
      />  

      {showWordmark && (
        <span className="inline-flex items-center gap-1">
          <span className={`font-semibold text-[#F5F5F7] whitespace-nowrap ${styles.text}`}>
            PAJACK
          </span>
          {verified && (
            <svg
              width={styles.badge}
              height={styles.badge}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Verified"
              className="shrink-0"
            >
              <circle cx="12" cy="12" r="10" fill="#1D9BF0" />
              <path
                d="M8.5 12.3L10.8 14.6L15.8 9.6"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
      )}
    </span>
  );
}
