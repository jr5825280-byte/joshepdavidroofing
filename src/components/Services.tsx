import { Building2, Wrench, Shield, Layers, Droplets, HardHat } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Commercial & Industrial Roofing",
    desc: "Full-service roofing for schools, factories, retail stores, malls, churches, and apartment buildings.",
  },
  {
    icon: Layers,
    title: "TPO, EPDM & PVC Systems",
    desc: "Single-ply membrane systems including TPO white roofs, EPDM, and PVC — approved installers of all major manufacturers.",
  },
  {
    icon: HardHat,
    title: "New Construction & Replacement",
    desc: "Complete roof replacement and new construction with custom tapered insulation systems and modified bitumen.",
  },
  {
    icon: Wrench,
    title: "Repairs & Maintenance",
    desc: "Fast, durable repairs and preventative maintenance programs to protect your investment.",
  },
  {
    icon: Shield,
    title: "Metal Roofing & Shingles",
    desc: "Metal roofing, architectural shingles, gutters, drains, and sheet metal — expertly installed.",
  },
  {
    icon: Droplets,
    title: "Roof Coating & Inspections",
    desc: "Hybrid cold process built-up roof systems, roof coatings, and thorough inspections.",
  },
];

const Services = () => (
  <section id="services" className="py-24">
    <div className="container">
      <h2 className="font-display text-4xl md:text-5xl font-semibold text-center mb-4">
        Our Roofing Services
      </h2>
      <div className="gold-border-line my-4" />
      <p className="text-center text-body max-w-2xl mx-auto mb-14 text-lg">
        Commercial, industrial, and residential — executed with over six decades
        of expertise.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
