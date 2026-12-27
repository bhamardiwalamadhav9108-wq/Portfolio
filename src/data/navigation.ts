import { professionalPositioning } from './profile';

export interface NavItem {
  name: string;
  href: string;
  id: string;
}

export interface SocialLink {
  name: string;
  icon: 'whatsapp' | 'gmail' | 'linkedin' | 'github';
  href: string;
  ariaLabel: string;
  tooltip: string;
}

export const navigationData = {
  brand: {
    monogram: 'MB',
    name: professionalPositioning.name,
    descriptor: professionalPositioning.descriptor,
  },
  blog: {
    name: 'Blog',
    href: 'https://blogs.mbwriterzzz.com/',
    ariaLabel: 'Open MBWriterzzz Blog website (opens in a new tab)',
  },
  links: [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Capabilities', href: '#capabilities', id: 'capabilities' },
    { name: 'Projects', href: '#work', id: 'work' },
    { name: 'Background', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ] as NavItem[],
  socials: [
    {
      name: 'GitHub',
      icon: 'github',
      href: 'https://github.com/Itisnotme9108',
      ariaLabel: 'Madhav Bhamardiwala on GitHub',
      tooltip: 'GitHub Profile',
    },
    {
      name: 'LinkedIn',
      icon: 'linkedin',
      href: 'https://www.linkedin.com/in/madhav-bhamardiwala-9b900137b/',
      ariaLabel: 'Madhav Bhamardiwala on LinkedIn',
      tooltip: 'LinkedIn Profile',
    },
    {
      name: 'Gmail',
      icon: 'gmail',
      href: 'mailto:madhavbhamardiwala@gmail.com?subject=Portfolio%20inquiry%20%7C%20Madhav%20Bhamardiwala',
      ariaLabel: 'Send email to Madhav Bhamardiwala',
      tooltip: 'Send Email via Gmail',
    },
    {
      name: 'WhatsApp',
      icon: 'whatsapp',
      href: 'https://wa.me/?text=Hi%20Madhav%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20talk%20about%20a%20project.',
      ariaLabel: 'Prepare a message for Madhav in WhatsApp',
      tooltip: 'Open WhatsApp with a message draft',
    },
  ] as SocialLink[],
};
