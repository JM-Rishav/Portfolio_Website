import { Heart, ArrowUp } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative py-16 border-t border-white/10">
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo & Copyright */}
            <div className="text-center md:text-left">
              <a
                href="#home"
                onClick={(e) => handleLinkClick(e, '#home')}
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#ff6b35] text-white font-bold text-xl font-oswald mb-4"
              >
                RK
              </a>
              <p className="text-sm text-[#b0b0b0]">
                © {new Date().getFullYear()} Rishav Kumar. All rights reserved.
              </p>
            </div>

            {/* Quick Links */}
            <nav className="flex flex-wrap justify-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-sm text-[#b0b0b0] hover:text-[#ff6b35] transition-colors duration-300 link-underline"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center justify-center w-12 h-12 rounded-full border border-white/20 text-white hover:bg-[#ff6b35] hover:border-[#ff6b35] transition-all duration-300"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>

          {/* Made with love */}
          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-sm text-[#b0b0b0] flex items-center justify-center gap-2">
              Made with <Heart className="w-4 h-4 text-[#ff6b35] fill-[#ff6b35]" /> by Rishav Kumar
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
