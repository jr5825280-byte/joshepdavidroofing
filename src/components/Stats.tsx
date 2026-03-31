const stats = [
  { value: "65+", label: "Years in Business" },
  { value: "1955", label: "Est. in Linden, NJ" },
  { value: "100%", label: "Licensed & Insured" },
  { value: "Tri-State", label: "Service Area" },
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
