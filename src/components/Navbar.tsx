import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Why Us", href: "#why-us" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/92 backdrop-blur-xl">
      <div className="container flex items-center justify-between py-5">
        <a href="#home" className="flex flex-col">
          <span className="font-display text-2xl font-semibold tracking-tight gold-gradient-text">
            JOSEPH DAVID
          </span>
          <span className="text-xs tracking-[2px] text-primary font-normal">
            ROOFING • LUXURY CRAFTSMANSHIP
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-foreground/90 font-medium hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-primary text-primary-foreground px-6 py-2 rounded-full font-semibold hover:bg-gold-dark transition-colors"
          >
            Free Estimate
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-foreground"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background pb-6">
          <div className="container flex flex-col items-center gap-5 pt-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-foreground/90 font-medium hover:text-primary transition-colors text-lg"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold"
            >
              Free Estimate
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
