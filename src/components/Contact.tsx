import { Phone, Mail, MapPin } from "lucide-react";
import { useState, FormEvent } from "react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24">
      <div className="container">
        <div className="bg-secondary rounded-[36px] p-8 md:p-12 border border-border">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
                Elevate your property today
              </h2>
              <p className="text-body mb-8">
                Experience the Joseph David difference — meticulous
                craftsmanship, white-glove service, and absolute reliability.
              </p>
              <p className="text-sm text-muted-foreground mb-8">
                Serving all New Jersey • Linden, Summit, Cranford, Westfield,
                Princeton & beyond
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-primary" />
                  <span>(908) 555-7663 (ROOF)</span>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-6 h-6 text-primary" />
                  <span>concierge@josephdavidroofing.com</span>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin className="w-6 h-6 text-primary" />
                  <span>Licensed • Insured • GAF Master Elite™</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              {submitted ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <p className="text-2xl font-display font-semibold text-primary mb-2">
                      Thank you!
                    </p>
                    <p className="text-body">
                      We'll be in touch within 24 hours.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    className="w-full bg-muted border border-input px-5 py-3.5 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full bg-muted border border-input px-5 py-3.5 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full bg-muted border border-input px-5 py-3.5 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                  <textarea
                    placeholder="Tell us about your project..."
                    rows={4}
                    className="w-full bg-muted border border-input px-5 py-3.5 rounded-3xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground font-bold py-3.5 rounded-full text-base hover:bg-gold-dark transition-colors"
                  >
                    Request Free Estimate →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
