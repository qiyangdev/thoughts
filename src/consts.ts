export const SITE_TITLE = 'Qiyang Wang';
export const SITE_DESCRIPTION = 'Notes by Qiyang Wang, a software engineer at Xiaomi in Beijing.';
export const SITE_URL = process.env.SITE_URL || 'https://example.com';

export const PORTRAIT: { light: string; dark?: string } | undefined = {
  light: '/portrait-light.webp',
  dark: '/portrait-dark.webp',
};

export const LINKS = [
  { label: 'Email', href: 'mailto:wangqiyangx@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/qiyangdev' },
  { label: 'X', href: 'https://x.com/qiyangdev' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wangqiyang/' },
];
