const stats = [
  { value: "30+", label: "Years of Legacy" },
  { value: "2,500+", label: "Luxury Projects" },
  { value: "100%", label: "Client Referral Rate" },
  { value: "24/7", label: "White-Glove Support" },
];

const Stats = () => (
  <section className="border-y border-border bg-secondary">
    <div className="container">
      <div className="flex flex-wrap justify-between text-center py-12 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="flex-1 min-w-[140px]">
            <h3 className="text-4xl md:text-5xl font-bold text-primary font-body">
              {s.value}
            </h3>
            <p className="text-sm tracking-wider uppercase mt-2 text-muted-foreground">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;
