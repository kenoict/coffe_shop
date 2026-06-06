import { useFadeIn } from "@/hooks/useFadeIn";
import { MapPin } from "lucide-react";
import heroImg from "@/assets/hero-coffee.jpg";

const HeroSection = () => {
  const ref = useFadeIn();

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Hearth & Bean café interior in Williamsburg, Brooklyn" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/65" />
      </div>

      <div ref={ref} className="section-fade-in relative z-10 container mx-auto px-4 md:px-8 py-32">
        <div className="max-w-2xl">
          <p className="font-body text-coffee-gold text-sm uppercase tracking-[0.3em] mb-4 font-semibold flex items-center gap-2">
            <MapPin className="h-4 w-4" /> Brooklyn, NY · Est. 2016
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Brooklyn's
            <br />
            <span className="italic text-coffee-gold">neighborhood roaster.</span>
          </h1>
          <p className="font-body text-primary-foreground/80 text-lg md:text-xl max-w-md mb-8 leading-relaxed">
            Direct-trade beans from family farms, roasted weekly in our Williamsburg roastery and served by baristas who know your name.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#menu"
              onClick={(e) => { e.preventDefault(); document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" }); }}
              className="bg-accent text-accent-foreground px-8 py-3.5 rounded-md font-body font-semibold text-sm hover:bg-coffee-gold transition-colors duration-200 hover:scale-105 transform"
            >
              See the Menu
            </a>
            <a
              href="#about"
              onClick={(e) => { e.preventDefault(); document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" }); }}
              className="border-2 border-primary-foreground/40 text-primary-foreground px-8 py-3.5 rounded-md font-body font-semibold text-sm hover:border-coffee-gold hover:text-coffee-gold transition-colors duration-200"
            >
              Our Story
            </a>
          </div>

          {/* Press strip */}
          <div className="mt-14 pt-6 border-t border-primary-foreground/15 max-w-lg">
            <p className="font-body text-primary-foreground/50 text-xs uppercase tracking-[0.25em] mb-3">As featured in</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-display italic text-primary-foreground/70 text-sm md:text-base">
              <span>The New York Times</span>
              <span>Eater NY</span>
              <span>Time Out</span>
              <span>Bon Appétit</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
