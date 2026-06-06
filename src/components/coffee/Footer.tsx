import { Coffee, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground py-16">
    <div className="container mx-auto px-4 md:px-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Coffee className="h-6 w-6 text-coffee-gold" />
            <span className="font-display text-lg font-bold text-background">Hearth &amp; Bean</span>
          </div>
          <p className="font-body text-background/50 text-sm leading-relaxed">
            Specialty coffee roasted in Brooklyn, NY since 2016. Direct-trade, small batch, shipped fresh across the USA.
          </p>
        </div>

        {/* Hours */}
        <div>
          <h4 className="font-display font-semibold text-background mb-4">Café Hours</h4>
          <div className="font-body text-background/50 text-sm space-y-1">
            <p>Mon – Fri · 6:30 AM – 7 PM</p>
            <p>Saturday · 7 AM – 8 PM</p>
            <p>Sunday · 8 AM – 6 PM</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-semibold text-background mb-4">Visit</h4>
          <div className="font-body text-background/50 text-sm space-y-1">
            <p>184 Bedford Avenue</p>
            <p>Brooklyn, NY 11249</p>
            <p>(718) 555-0142</p>
            <p>hello@hearthandbean.com</p>
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-display font-semibold text-background mb-4">Follow</h4>
          <div className="flex gap-4 mb-4">
            <a href="#" aria-label="Instagram" className="text-background/50 hover:text-coffee-gold transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Facebook" className="text-background/50 hover:text-coffee-gold transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Twitter" className="text-background/50 hover:text-coffee-gold transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
          <p className="font-body text-background/40 text-xs">@hearthandbeanbk</p>
        </div>
      </div>

      <div className="border-t border-background/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="font-body text-background/30 text-xs">
          © {new Date().getFullYear()} Hearth &amp; Bean Coffee Co., LLC. All rights reserved.
        </p>
        <p className="font-body text-background/30 text-xs">
          Roasted with care in Brooklyn, NY 🇺🇸
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
