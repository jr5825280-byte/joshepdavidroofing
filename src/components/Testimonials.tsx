import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    text: "I have been with Joseph David for over thirty some years, so if I didn't like their work, I wouldn't have stayed with them.",
    name: "Louis Clark",
    location: "Linden, NJ",
  },
  {
    text: "As always it was a pleasure doing business with honest, reliable, professional people.",
    name: "Newstech NJ",
    location: "Elizabeth, NJ",
  },
  {
    text: "Your crew was very good and helpful in letting us keep the driveway open for our trucks and deliveries.",
    name: "Rolex Company",
    location: "Summit, NJ",
  },
  {
    text: "Mark was very nice to work with and took the time to answer our questions.",
    name: "Jennifer & Matthew Daly",
    location: "Rahway, NJ",
  },
  {
    text: "Work completed in a timely manner, quality of work very good. Timely responses to all inquiries.",
    name: "Roselle Park BOE",
    location: "Garwood, NJ",
  },
  {
    text: "Very pleased with the work, excellent job!",
    name: "Ace Sign Co. Inc.",
    location: "Westfield, NJ",
  },
  {
    text: "I would highly recommend your company!",
    name: "Patricia Merrill",
    location: "Short Hills, NJ",
  },
  {
    text: "You are what I expected from a professional. You are my roofing company.",
    name: "D&M Custom Construction LLC",
    location: "New Providence, NJ",
  },
  {
    text: "Job well done and I'm looking forward to seeing you again to finish another section of the building!",
    name: "Sondek Inc.",
    location: "Plainfield, NJ",
  },
];

const Testimonials = () => (
  <section id="reviews" className="py-24">
    <div className="container">
      <h2 className="font-display text-4xl md:text-5xl font-semibold text-center mb-4">
        Client Testimonials
      </h2>
      <div className="gold-border-line my-4" />
      <p className="text-center text-body max-w-2xl mx-auto mb-14 text-lg">
        Real feedback from our clients across Linden, Summit, Westfield,
        Rahway, Elizabeth, and beyond.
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
