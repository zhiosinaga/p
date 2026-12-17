import type {ReactNode} from 'react';
import {NavItem} from '../config/site.config';
import {Footer} from './Footer';
import {Navbar} from './Navbar';

interface MainLayoutProps {
  children: ReactNode;
  activeNavOverride?: NavItem['id'];
  onNavigateSection?: (id: NavItem['id']) => void;
}

export function MainLayout({
  children,
  activeNavOverride,
  onNavigateSection,
}: MainLayoutProps) {
  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F5F5F7] flex flex-col">
      {/* Subtle architectural ambient gradient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-white/[0.03] blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] rounded-full bg-zinc-400/[0.025] blur-[150px]" />
      </div>

      <Navbar
        activeOverride={activeNavOverride}
        onNavigateSection={onNavigateSection}
      />

      <main className="relative flex-1">{children}</main>

      <Footer />
    </div>
  );
}
