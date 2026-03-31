const Footer = () => (
  <footer className="bg-[hsl(270,7%,2%)] border-t border-border py-12 text-center">
    <div className="container">
      <h3 className="font-display text-xl font-semibold gold-gradient-text mb-1">
        JOSEPH DAVID ROOFING
      </h3>
      <p className="text-sm text-muted-foreground mb-2">
        New Jersey's #1 Choice in Roofing Since 1955
      </p>
      <p className="text-xs text-muted-foreground mb-4">
        <a href="tel:+19089250007" className="hover:text-primary transition-colors">
          (908) 925-0007
        </a>
        {" • "}
        <a href="https://www.jdavidroofing.net" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
          www.jdavidroofing.net
        </a>
      </p>
      <p className="text-xs text-muted-foreground">
        © {new Date().getFullYear()} Joseph David Roofing — Fully Licensed &
        Insured • Linden, NJ
      </p>
    </div>
  </footer>
);

export default Footer;
