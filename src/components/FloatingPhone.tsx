import { Phone } from "lucide-react";

const FloatingPhone = () => (
  <a
    href="tel:+19089250007"
    className="fixed bottom-7 right-7 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-110 hover:bg-gold-dark transition-all"
    aria-label="Call (908) 925-0007"
  >
    <Phone className="w-6 h-6" />
  </a>
);

export default FloatingPhone;
