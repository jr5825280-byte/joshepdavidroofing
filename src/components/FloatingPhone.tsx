import { Phone } from "lucide-react";

const FloatingPhone = () => (
  <a
    href="tel:+19085557663"
    className="fixed bottom-7 right-7 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-110 hover:bg-gold-dark transition-all"
    aria-label="Call us"
  >
    <Phone className="w-6 h-6" />
  </a>
);

export default FloatingPhone;
