export type SocialPlatformId =
  | 'telegram'
  | 'whatsapp'
  | 'instagram'
  | 'facebook'
  | 'x'
  | 'tiktok'
  | 'github';

export interface SocialContactItem {
  id: string;
  name: string;
  appName: string;
  accountName: string;
  icon: SocialPlatformId;
  url: string;
}

/**
 * Konfigurasi kontak terpusat yang minimalis.
 * Perbarui `accountName` dan `url` dari satu file ini saja.
 */
export const contactConfig: {
  heading: string;
  subtitle: string;
  items: SocialContactItem[];
} = {
  heading: 'Saluran Kontak',
  subtitle: 'Disimpan/Follow saja jangan dichat.',
  items: [
    {
      id: 'channel-telegram',
      name: 'Channel Telegram',
      appName: 'Telegram',
      accountName: 'PBSN',
      icon: 'telegram',
      url: 'https://t.me/pbsnch',
    },
    {
      id: 'telegram',
      name: 'Telegram',
      appName: 'Telegram',
      accountName: 'PAJACK',
      icon: 'telegram',
      url: 'https://t.me/zhitera',
    },
    {
      id: 'whatsapp-channel',
      name: 'Whatsapp Channel',
      appName: 'WhatsApp',
      accountName: 'PBSN',
      icon: 'whatsapp',
      url: 'https://whatsapp.com/channel/0029VaO20owG3R3bsKFkOk3i',
    },
    {
      id: 'whatsapp',
      name: 'Whatsapp',
      appName: 'WhatsApp',
      accountName: 'Zhio Sinaga',
      icon: 'whatsapp',
      url: 'https://wa.me/6285668888379',
    },
    {
      id: 'instagram-utama',
      name: 'Instagram utama',
      appName: 'Instagram',
      accountName: '@zhiosinaga',
      icon: 'instagram',
      url: 'https://www.instagram.com/zhiosinaga?cnvx=MXJ0NmlmMnExbTJoZw==',
    },
    {
      id: 'instagram-scc',
      name: 'Instagram Scc',
      appName: 'Instagram',
      accountName: '@sthdyenglesh',
      icon: 'instagram',
      url: 'https://www.instagram.com/sthdyenglesh?jplx=MW1iZ2F3ZHkycWk1aA==',
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      appName: 'TikTok',
      accountName: '@zhiosinaga',
      icon: 'tiktok',
      url: 'https://tiktok.com/@zhiosinagaofc',
    },
    {
      id: 'github',
      name: 'Git Hub',
      appName: 'GitHub',
      accountName: 'Zhio Sinaga',
      icon: 'github',
      url: 'https://github.com/zhiosinaga/zhiosinaga',
    },
  ],
};
