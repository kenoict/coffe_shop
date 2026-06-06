import { useFadeIn } from "@/hooks/useFadeIn";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Williamsburg, Brooklyn",
    text: "I've lived three blocks from Hearth & Bean for six years and it's still the best part of my morning. The Bedford Ave. blend on espresso is unreal — and the baristas actually remember my order.",
    stars: 5,
  },
  {
    name: "James Rodriguez",
    role: "Verified Google Review",
    text: "Came in from Manhattan after reading the Eater piece. Got the brown butter oat latte and a Yirgacheffe pour-over. Worth the L train, easily. Bought a bag of beans for home — still drinking it two weeks later.",
    stars: 5,
  },
  {
    name: "Priya Kapoor",
    role: "Food writer, Brooklyn",
    text: "The sourcing transparency here is the real deal. They'll walk you through which farm your cup came from and why it tastes the way it does. This isn't coffee theater — it's a genuinely great roastery.",
    stars: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useFadeIn();

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-background">
      <div ref={ref} className="section-fade-in container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.25em] mb-3 font-semibold">Reviews</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            4.9 stars from <span className="italic text-accent">2,100+</span> neighbors
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-card rounded-xl p-8 border border-border hover:border-accent transition-all duration-300 hover:shadow-xl group"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-coffee-gold text-coffee-gold" />
                ))}
              </div>
              <p className="font-body text-muted-foreground text-sm leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-display font-semibold text-foreground">{t.name}</p>
                <p className="font-body text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
