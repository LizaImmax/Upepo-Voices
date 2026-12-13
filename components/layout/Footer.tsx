import Link from 'next/link';
import { Twitter, Linkedin, Youtube, Github, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    content: [
      { name: 'Stories', href: '/stories' },
      { name: 'Podcasts', href: '/podcasts' },
      { name: 'Tech Talks', href: '/tech-talks' },
      { name: 'Community', href: '/community' },
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Submit Story', href: '/submit' },
      { name: 'Contact', href: '/contact' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Publication release', href: '/release' },
    ],
  };

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'YouTube', icon: Youtube, href: '#' },
    { name: 'GitHub', icon: Github, href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-br from-primary-950 via-indigo-950 to-primary-900 dark:from-gray-950 dark:via-indigo-950 dark:to-gray-900 text-white border-t-2 border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-display font-bold mb-4">Upepo Voices</h3>
            <p className="text-primary-200 dark:text-gray-300 mb-6 max-w-md">
              Where cloud builders and dreamers share their journeys. 
              Amplifying the voices of tech professionals and innovators worldwide.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="p-2 bg-white/10 dark:bg-white/5 rounded-lg hover:bg-white/20 dark:hover:bg-white/10 transition-colors border-2 border-transparent hover:border-white"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Content Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Content</h4>
            <ul className="space-y-2">
              {footerLinks.content.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-primary-200 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-primary-200 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-primary-200 dark:text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} Upepo Voices. All rights reserved.
          </p>
          <p className="text-primary-200 dark:text-gray-400 text-sm flex items-center">
            Made with <span className="text-red-400 mx-1">♥</span> for the tech community
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
