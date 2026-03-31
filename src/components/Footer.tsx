const Footer = () => (
  <footer className="bg-[hsl(270,7%,2%)] border-t border-border py-12 text-center">
    <div className="container">
      <h3 className="font-display text-xl font-semibold gold-gradient-text mb-1">
        JOSEPH DAVID ROOFING
      </h3>
      <p className="text-sm text-muted-foreground mb-4">
        Integrity. Craftsmanship. Legacy.
      </p>
      <p className="text-xs text-muted-foreground">
        © {new Date().getFullYear()} Joseph David Roofing — New Jersey's Premier
        Luxury Roofing Contractor
      </p>
    </div>
  </footer>
);

export default Footer;
