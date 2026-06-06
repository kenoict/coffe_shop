import { useFadeIn } from "@/hooks/useFadeIn";
import { Coffee } from "lucide-react";

const menuItems = [
  { name: "Ethiopia Yirgacheffe", desc: "Bright jasmine, bergamot, honey", price: "$5.75" },
  { name: "Colombia Huila", desc: "Milk chocolate, almond, red apple", price: "$5.25" },
  { name: "Guatemala Antigua", desc: "Brown sugar, cocoa, soft spice", price: "$5.50" },
  { name: "Bedford Ave. Blend", desc: "Our signature espresso — caramel & dark cherry", price: "$5.00" },
  { name: "Brown Butter Oat Latte", desc: "Oatly, house brown-butter syrup, sea salt", price: "$6.75" },
  { name: "48-Hour Cold Brew", desc: "Slow-steeped Colombian, served on nitro", price: "$6.25" },
];

const MenuSection = () => {
  const ref = useFadeIn();

  return (
    <section id="menu" className="py-24 md:py-32 bg-card">
      <div ref={ref} className="section-fade-in container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <p className="font-body text-accent text-sm uppercase tracking-[0.25em] mb-3 font-semibold">The Menu</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Roasted weekly, <span className="italic text-accent">served daily</span>
          </h2>
          <p className="font-body text-muted-foreground mt-4 max-w-xl mx-auto">
            Prices reflect our 12 oz pour. Whole-bean bags (12 oz / 5 lb) available in-store and shipped fresh nationwide.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="group bg-background rounded-xl p-6 border border-border hover:border-accent hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <Coffee className="h-5 w-5 text-accent opacity-60 group-hover:opacity-100 transition-opacity" />
                <span className="font-display text-lg font-bold text-accent">{item.price}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-1">{item.name}</h3>
              <p className="font-body text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
