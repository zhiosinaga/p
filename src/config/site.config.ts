export interface NavItem {
  id: 'home' | 'about' | 'interests' | 'contact';
  label: string;
  href: string;
}

export interface ClockConfig {
  defaultFormat: '24h' | '12h';
  showSeconds: boolean;
  allowToggle: boolean;
  locationLabel: string;
  sub: string;
}

export interface SiteConfig {
  brandName: string;
  Asosiasi: string;
  tagline: string;
  heroVisual: string;
  loadingImages: [string, string];
  loadingDurationMs: number;
  navItems: NavItem[];
  clock: ClockConfig;
  footerNote: string;
}

export const siteConfig: SiteConfig = {
  brandName: 'PAJACK',
  Asosiasi: 'Zhitera',
  tagline: 'Hanya coba mencoba dan terus dicoba .',
  heroVisual: '/src/assets/images/logopajack.png',
  loadingImages: [
    '/src/assets/images/logopajack.png',
    '/src/assets/images/aboutmeblck.jpg',
  ],
  loadingDurationMs: 2800,
  navItems: [
    {id: 'home', label: 'Beranda', href: '#home'},
    {id: 'about', label: 'Tentang Saya', href: '#about'},
    {id: 'interests', label: 'Minat Pribadi', href: '#interests'},
    {id: 'contact', label: 'Kontak', href: '#contact'},
  ],
  clock: {
    defaultFormat: '24h',
    showSeconds: true,
    allowToggle: true,
    locationLabel: 'Waktu Lokal',
    sub: 'Logo',
  },
  footerNote: '"Ia membuat segala sesuatu indah pada waktunya"- Pengkhotbah 3:11.',
};
