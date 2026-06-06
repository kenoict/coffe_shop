import { useState } from "react";
import { Coffee, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Our Story", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Visit", href: "#subscribe" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between py-4 px-4 md:px-8">
        <a href="#hero" className="flex items-center gap-2 group" onClick={() => handleNav("#hero")}>
          <Coffee className="h-7 w-7 text-accent transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-display text-xl font-bold text-foreground tracking-tight">Hearth &amp; Bean</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="font-body text-sm font-medium text-muted-foreground hover:text-accent transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-accent after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#subscribe")}
            className="bg-primary text-primary-foreground px-5 py-2 rounded-md font-body text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
          >
            Order Online
          </button>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="md:hidden bg-background border-t border-border px-4 pb-6 animate-fade-in" aria-label="Mobile navigation">
          <div className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="font-body text-base text-muted-foreground hover:text-accent transition-colors text-left"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav("#subscribe")}
              className="bg-primary text-primary-foreground px-5 py-2.5 rounded-md font-body text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-colors w-full"
            >
              Order Online
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
