import { useFadeIn } from "@/hooks/useFadeIn";
import drinksImg from "@/assets/coffee-drinks.jpg";

const AboutSection = () => {
  const ref = useFadeIn();

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div ref={ref} className="section-fade-in container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="order-2 md:order-1">
            <p className="font-body text-accent text-sm uppercase tracking-[0.25em] mb-3 font-semibold">Our Story</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              From a Bedford Ave. <span className="italic text-accent">garage</span> to your cup.
            </h2>
            <p className="font-body text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
              Hearth &amp; Bean started in 2016 when founders Mara Ellis and Daniel Cho rebuilt a 1950s Probat roaster in a Williamsburg garage. Nine years later, we still roast every bag by hand, three blocks from where it all began.
            </p>
            <p className="font-body text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              We work directly with producers in Ethiopia, Colombia, and Guatemala — paying an average of 2.4x the Fair Trade minimum — so the people growing your coffee are paid like the craftspeople they are.
            </p>
            <div className="flex gap-12">
              <div>
                <p className="font-display text-3xl font-bold text-accent">14</p>
                <p className="font-body text-sm text-muted-foreground mt-1">Partner Farms</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-accent">9 yrs</p>
                <p className="font-body text-sm text-muted-foreground mt-1">In Brooklyn</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-accent">4.9★</p>
                <p className="font-body text-sm text-muted-foreground mt-1">on Google (2.1k)</p>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src={drinksImg} alt="Pour-over coffee and espresso drinks at Hearth & Bean" className="w-full h-auto hover:scale-105 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
