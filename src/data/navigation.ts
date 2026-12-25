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
    name: 'Madhav Bhamardiwala',
    descriptor: 'AI-NATIVE WEB DEVELOPER · BUILDER',
  },
  links: [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Work', href: '#work', id: 'work' },
    { name: 'Research', href: '#research', id: 'research' },
    { name: 'Venture Lab', href: '#venture-lab', id: 'venture-lab' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ] as NavItem[],
  sectionRailLinks: [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Featured', href: '#work', id: 'work' },
    { name: 'Repo Lab', href: '#repo-lab', id: 'repo-lab' },
    { name: 'Build Log', href: '#build-log', id: 'build-log' },
    { name: 'Research', href: '#research', id: 'research' },
    { name: 'Venture Lab', href: '#venture-lab', id: 'venture-lab' },
    { name: 'Writing', href: '#writing', id: 'writing' },
    { name: 'Experience', href: '#experience', id: 'experience' },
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
      name: 'WhatsApp',
      icon: 'whatsapp',
      href: 'https://wa.me/?text=Hello%20Madhav%2C%20I%20reviewed%20your%20portfolio%20and%20would%20love%20to%20discuss%20an%20AI%20innovation%20or%20business%20collaboration.',
      ariaLabel: 'Reach Madhav via WhatsApp',
      tooltip: 'Connect on WhatsApp',
    },
    {
      name: 'Gmail',
      icon: 'gmail',
      href: 'mailto:madhavbhamardiwala@gmail.com?subject=Strategic%20Collaboration%20Inquiry%20%7C%20Madhav%20Bhamardiwala',
      ariaLabel: 'Send email to Madhav Bhamardiwala',
      tooltip: 'Send Email via Gmail',
    },
    {
      name: 'LinkedIn',
      icon: 'linkedin',
      href: 'https://www.linkedin.com/in/madhav-bhamardiwala-9b900137b/',
      ariaLabel: 'Madhav Bhamardiwala on LinkedIn',
      tooltip: 'LinkedIn Profile',
    },
  ] as SocialLink[],
};
