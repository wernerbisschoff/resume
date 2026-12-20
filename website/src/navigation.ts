import { getPermalink, getBlogPermalink } from './utils/permalinks';
import { CONTACT_INFO } from './config/contact';

export const headerData = {
  links: [
    { text: 'Work', href: getPermalink('/work') },
    { text: 'Notes', href: getBlogPermalink() },
    { text: 'Buildbard', href: getPermalink('/buildbard') },
    { text: 'CV', href: getPermalink('/resume') },
    { text: 'Contact', href: getPermalink('/contact') },
  ],
  actions: [],
};

export const footerData = {
  email: CONTACT_INFO.email,
  socialLinks: [
    {
      ariaLabel: 'GitHub',
      icon: CONTACT_INFO.social.github.icon,
      href: CONTACT_INFO.social.github.url,
    },
    {
      ariaLabel: 'LinkedIn',
      icon: CONTACT_INFO.social.linkedin.icon,
      href: CONTACT_INFO.social.linkedin.url,
    },
    {
      ariaLabel: 'X (Twitter)',
      icon: 'tabler:brand-x',
      href: CONTACT_INFO.social.twitter.url,
    },
  ],
  links: [],
  secondaryLinks: [],
};
