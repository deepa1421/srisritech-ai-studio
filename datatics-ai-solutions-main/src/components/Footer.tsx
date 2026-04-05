const Footer = () => {
  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  const socials = [
    { label: "Twitter / X", href: "http://www.twitter.com" },
    { label: "Instagram", href: "http://www.instagram.com" },
    { label: "LinkedIn", href: "#" },
    { label: "Dribbble", href: "http://www.dribbble.com" },
  ];

  return (
    <footer className="relative py-16 px-6 section-divider">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full border border-cyan-400/60 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-cyan-400" />
              </div>
              <span className="font-display font-700 text-lg text-white">
                Sri<span className="text-cyan-400">Sri</span>Tech
              </span>
            </div>
            <p className="text-white/30 text-sm leading-relaxed max-w-xs">
              Agentic AI that thinks qualitatively, measures quantitatively, and delivers insights that matter.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-xs text-white/20 tracking-[0.3em] uppercase mb-6">Navigation</div>
            <div className="flex flex-col gap-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/40 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social + contact */}
          <div>
            <div className="text-xs text-white/20 tracking-[0.3em] uppercase mb-6">Connect</div>
            <div className="flex flex-col gap-3 mb-8">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-sm text-white/40 hover:text-cyan-400 transition-colors duration-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <a
              href="mailto:raviraj_mehta@srisritech.com"
              className="text-sm text-white/40 hover:text-white transition-colors"
            >
              raviraj_mehta@srisritech.com
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-xs text-white/20">
            © 2025 SrisriTech AI Studio. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            This site is protected by reCAPTCHA and Google Privacy Policy.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
