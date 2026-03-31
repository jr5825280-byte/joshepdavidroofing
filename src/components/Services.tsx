import { Home, Building2, Wrench, Shield } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Luxury Residential",
    desc: "Custom slate, tile, and architectural shingles that elevate curb appeal and value.",
  },
  {
    icon: Building2,
    title: "Premium Commercial",
    desc: "Rolex Company, Ace Sign Co., and other industry leaders trust our flat & metal systems.",
  },
  {
    icon: Wrench,
    title: "Expert Repairs",
    desc: "Fast, durable solutions that respect your time — no leaks, no shortcuts.",
  },
  {
    icon: Shield,
    title: "Preventative Maintenance",
    desc: "Prolong the life of your investment with our biannual inspection program.",
  },
];

const Services = () => (
  <section id="services" className="py-24">
    <div className="container">
      <h2 className="font-display text-4xl md:text-5xl font-semibold text-center mb-4">
        Bespoke Roofing Services
      </h2>
      <div className="gold-border-line my-4" />
      <p className="text-center text-body max-w-2xl mx-auto mb-14 text-lg">
        Residential estates, commercial landmarks, and everything in between —
        executed with precision.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {services.map((s) => (
          <div
            key={s.title}
            className="bg-card/70 backdrop-blur-sm rounded-2xl p-7 border-l-4 border-primary hover:bg-card transition-colors"
          >
            <s.icon className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-display text-xl font-semibold mb-3">{s.title}</h3>
            <p className="text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
