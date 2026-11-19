export interface NavItem {
  name: string;
  href: string;
  id: string;
}

export interface SocialLink {
  name: string;
  icon: 'whatsapp' | 'gmail' | 'linkedin';
  href: string;
  ariaLabel: string;
  tooltip: string;
}

export const navigationData = {
  brand: {
    monogram: '+MB',
    name: 'Madhav Bhamardiwala',
    descriptor: 'AI-POWERED BUSINESS DEVELOPMENT / SUSTAINABLE INNOVATION',
  },
  links: [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Work', href: '#work', id: 'work' },
    { name: 'Research', href: '#research', id: 'research' },
    { name: 'Venture Lab', href: '#venture-lab', id: 'venture-lab' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ] as NavItem[],
  socials: [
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
