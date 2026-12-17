interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  title,
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F7] text-balance leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-base text-[#98989F] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
