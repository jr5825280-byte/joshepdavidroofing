import { Gem, Handshake, Clock, Heart } from "lucide-react";

const features = [
  {
    icon: Gem,
    title: "60+ Years of Experience",
    desc: "Opened in 1955, Joseph David Roofing continues to expand with full-service, professional roofing applications across the Tri-State Area.",
  },
  {
    icon: Handshake,
    title: "Honest & Reliable",
    desc: '"As always it was a pleasure doing business with honest, reliable, professional people." – Newstech NJ, Elizabeth',
  },
  {
    icon: Clock,
    title: "Timely & Responsive",
    desc: '"Work completed in a timely manner, quality of work very good. Timely responses to all inquiries." – Roselle Park BOE',
  },
  {
    icon: Heart,
    title: "Personalized Service",
    desc: '"Mark was very nice to work with and took the time to answer our questions." – Jennifer & Matthew Daly, Rahway',
  },
];

const WhyUs = () => (
  <section id="why-us" className="py-24">
    <div className="container">
      <h2 className="font-display text-4xl md:text-5xl font-semibold text-center mb-4">
        Why Choose Joseph David Roofing
      </h2>
      <div className="gold-border-line my-4" />
      <p className="text-center text-body max-w-2xl mx-auto mb-14 text-lg">
        Trusted by schools, factories, retail stores, community centers,
        churches, and apartment buildings across New Jersey since 1955.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f) => (
          <div
            key={f.title}
            className="bg-card rounded-3xl p-8 text-center border border-border hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_30px_-12px_rgba(0,0,0,0.6)] transition-all"
          >
            <f.icon className="w-10 h-10 text-primary mx-auto mb-6" />
            <h3 className="font-display text-xl font-semibold mb-3">{f.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyUs;
