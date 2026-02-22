const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg btn-glow flex items-center justify-center">
              <span className="font-display font-bold text-primary-foreground text-xs">S</span>
            </div>
            <span className="font-display font-bold text-foreground">
              Srisri<span className="gradient-text">Tech</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <a href="#services" className="hover:text-foreground transition-colors">Services</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">Process</a>
            <a href="#case-studies" className="hover:text-foreground transition-colors">Case Studies</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()} SrisriTech. Powered by{" "}
            <span className="gradient-text font-semibold">DATATICS</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
