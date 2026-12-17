import type {ReactNode} from 'react';

interface GlassSurfaceProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'subtle';
}

export function GlassSurface({
  children,
  className = '',
  variant = 'default',
}: GlassSurfaceProps) {
  const baseClass = variant === 'subtle' ? 'liquid-glass-subtle' : 'liquid-glass';
  return <div className={`${baseClass} rounded-2xl ${className}`}>{children}</div>;
}
