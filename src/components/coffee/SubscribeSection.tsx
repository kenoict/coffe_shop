import { useState } from "react";
import { useFadeIn } from "@/hooks/useFadeIn";
import { Send, MapPin, Phone, Clock } from "lucide-react";

const SubscribeSection = () => {
  const ref = useFadeIn();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section id="subscribe" className="py-24 md:py-32 bg-primary">
      <div ref={ref} className="section-fade-in container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto items-center">
          {/* Visit */}
          <div className="text-primary-foreground">
            <p className="font-body text-primary-foreground/70 text-sm uppercase tracking-[0.25em] mb-3 font-semibold">
              Visit Us
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
              Come say <span className="italic">hi.</span>
            </h2>
            <div className="space-y-4 font-body text-primary-foreground/80">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 text-coffee-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-primary-foreground">184 Bedford Avenue</p>
                  <p className="text-sm">Brooklyn, NY 11249</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="h-5 w-5 text-coffee-gold shrink-0 mt-0.5" />
                <p>(718) 555-0142</p>
              </div>
              <div className="flex gap-3">
                <Clock className="h-5 w-5 text-coffee-gold shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p>Mon – Fri · 6:30 AM – 7 PM</p>
                  <p>Sat · 7 AM – 8 PM</p>
                  <p>Sun · 8 AM – 6 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <p className="font-body text-primary-foreground/70 text-sm uppercase tracking-[0.25em] mb-3 font-semibold">
              Newsletter
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-3">
              New roast drops, first.
            </h3>
            <p className="font-body text-primary-foreground/70 text-sm md:text-base mb-8">
              Join 8,400+ subscribers. Get fresh-bean alerts, brew guides, and a 10% off code for your first online order.
            </p>

            {submitted ? (
              <div className="bg-primary-foreground/10 rounded-xl p-6 border border-primary-foreground/20">
                <p className="font-display text-xl font-semibold text-primary-foreground mb-1">You're in! ☕</p>
                <p className="font-body text-primary-foreground/70 text-sm">Check your inbox for that 10% off code.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-md bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 font-body text-sm focus:outline-none focus:border-coffee-gold transition-colors"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="bg-accent text-accent-foreground px-6 py-3.5 rounded-md font-body font-semibold text-sm hover:bg-coffee-gold transition-colors duration-200 flex items-center justify-center gap-2 hover:scale-105 transform"
                >
                  <Send className="h-4 w-4" />
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubscribeSection;
