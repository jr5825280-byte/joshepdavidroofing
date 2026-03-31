import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    text: "It was a pleasure doing business with honest, reliable, professional people. They did an excellent job and I would highly recommend them.",
    name: "Newstech NJ",
    location: "Linden, NJ",
  },
  {
    text: "Work completed in a timely manner, quality of work very good. Timely responses to all communications. Would definitely use again.",
    name: "Roselle Park BOE",
    location: "Roselle Park, NJ",
  },
  {
    text: "Mark was very nice to work with and took the time to answer our questions. The crew was professional and the roof looks amazing.",
    name: "The Daly Family",
    location: "Summit, NJ",
  },
  {
    text: "Joseph David Roofing exceeded all expectations. From the initial consultation to the final walkthrough, everything was handled with care and precision.",
    name: "The Romano Estate",
    location: "Westfield, NJ",
  },
  {
    text: "We've used them for three commercial properties now. Consistent quality, fair pricing, and they stand behind their work every time.",
    name: "Ace Sign Co.",
    location: "Cranford, NJ",
  },
  {
    text: "After the storm damaged our slate roof, they responded within hours. The repair was flawless and our insurance process was seamless with their help.",
    name: "The Henderson Family",
    location: "Rahway, NJ",
  },
];

const Testimonials = () => (
  <section id="reviews" className="py-24">
    <div className="container">
      <h2 className="font-display text-4xl md:text-5xl font-semibold text-center mb-4">
        Client Love • 30+ Years of Trust
      </h2>
      <div className="gold-border-line my-4" />
      <p className="text-center text-body max-w-2xl mx-auto mb-14 text-lg">
        Real experiences from our clients across Linden, Summit, Westfield,
        Rahway, and beyond.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-card rounded-2xl p-7 border border-border hover:border-primary hover:bg-secondary/50 transition-all"
          >
            <Quote className="w-7 h-7 text-primary opacity-50 mb-3" />
            <div className="flex gap-1 text-primary mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary" />
              ))}
            </div>
            <p className="text-sm italic text-body leading-relaxed mb-5">
              "{t.text}"
            </p>
            <p className="font-bold text-primary">{t.name}</p>
            <p className="text-xs text-muted-foreground">{t.location}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
