export interface SocialLink {
  id: string;
  label: string;
  href: string;
  platform: 'github' | 'linkedin' | 'facebook';
}

export const PROFILE = {
  brandPrefix: 'GZ',
  brandSuffix: 'Portfolio',
  name: 'Gal Zisin',
  shortName: 'GalZ',
  greeting: 'Hello, my name is',
  roles: ['a Full Stack Developer', 'an Electrical Engineer'],
  location: 'Israel',
  email: 'galzisin86@gmail.com',
  avatarUrl: '/images/gal-zisin.webp',
  avatarAlt: 'Portrait of Gal Zisin',
  cvUrl: '/static/CV_Gal_Zisin_EN.pdf',
  cvFileName: 'CV_Gal_Zisin_EN.pdf',
  bio: "I hold a Bachelor's degree in Electrical Engineering and transitioned into full-stack web development. I specialize in building reliable, modern web applications across both client-side and server-side technologies.",
  highlights: [
    { label: 'Education', value: 'B.Sc. Electrical Engineering' },
    { label: 'Focus', value: 'Full Stack Web Development' },
    { label: 'Stack', value: 'React, Angular, Node.js, .NET, Java' },
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub profile',
      href: 'https://github.com/GalZisin',
      platform: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn profile',
      href: 'https://www.linkedin.com/in/gal-zisin-907b65b0/',
      platform: 'linkedin',
    },
    {
      id: 'facebook',
      label: 'Facebook profile',
      href: 'https://www.facebook.com/gal.zisin/',
      platform: 'facebook',
    },
  ] satisfies SocialLink[],
};

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];
