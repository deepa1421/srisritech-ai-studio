import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["About", "Services", "Process", "Testimonials", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#080808]/90 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 rounded-full bg-cyan-400/20 animate-pulse-ring" />
            <div className="relative w-8 h-8 rounded-full border border-cyan-400/60 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-cyan-400" />
            </div>
          </div>
          <span className="font-display font-700 text-lg text-white tracking-tight">
            Sri<span className="text-cyan-400">Sri</span>Tech
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-white/50 hover:text-white transition-colors duration-300 tracking-wide"
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="mailto:raviraj_mehta@srisritech.com"
            className="text-sm text-white/50 hover:text-cyan-400 transition-colors"
          >
            raviraj_mehta@srisritech.com
          </a>
          <a
            href="#contact"
            className="relative px-5 py-2.5 text-sm font-medium text-[#080808] bg-cyan-400 rounded-full overflow-hidden group"
          >
            <span className="relative z-10">Get Started</span>
            <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${menuOpen ? "max-h-96" : "max-h-0"}`}>
        <div className="px-6 pb-8 pt-4 flex flex-col gap-6 bg-[#080808]/95 backdrop-blur-xl border-b border-white/5">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-white/60 hover:text-white transition-colors font-display text-lg"
            >
              {link}
            </a>
          ))}
          <a href="#contact" className="self-start px-5 py-2.5 text-sm font-medium text-[#080808] bg-cyan-400 rounded-full">
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
