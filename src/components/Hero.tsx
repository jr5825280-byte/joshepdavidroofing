import heroImg from "@/assets/hero-roofing.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Commercial roofing in New Jersey"
          className="w-full h-full object-cover object-center"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-2xl">
          <span className="text-primary tracking-[3px] font-medium text-sm mb-5 inline-block uppercase">
            New Jersey's #1 Choice in Roofing
          </span>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] mb-6 text-foreground">
            Where Integrity Meets Excellence
          </h1>
          <p className="text-lg text-body mb-8 max-w-lg">
            Since 1955, Joseph David Roofing has delivered full-service,
            professional roofing applications and maintenance for commercial and
            industrial properties across the Tri-State Area.
          </p>
          <div className="flex flex-wrap gap-5">
            <a
              href="#contact"
              className="bg-primary text-primary-foreground px-9 py-4 rounded-full font-bold text-base hover:bg-gold-dark hover:-translate-y-1 hover:shadow-[0_12px_20px_-10px_hsl(var(--gold)/0.4)] transition-all"
            >
              Request Free Consultation
            </a>
            <a
              href="tel:+19089250007"
              className="border-[1.5px] border-primary bg-transparent text-foreground px-9 py-4 rounded-full font-semibold hover:bg-primary/10 transition-all"
            >
              📞 (908) 925-0007
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
