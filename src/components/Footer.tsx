import { Sparkles, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-foreground text-background/70 py-20">
    <div className="mx-auto max-w-7xl px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-lg font-semibold text-background tracking-tight">EDISLO</span>
          </Link>
          <p className="text-sm leading-relaxed">
            Precision cleaning for the Edisto coastline. Serving luxury homes and vacation rentals since 2018.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-background mb-4 uppercase tracking-wider">Services</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/services" className="hover:text-primary transition-colors">Deep Residential</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors">Vacation Rental</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors">Post-Construction</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors">Move-In / Move-Out</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-background mb-4 uppercase tracking-wider">Company</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
            <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            <li><Link to="/booking" className="hover:text-primary transition-colors">Book Now</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-background mb-4 uppercase tracking-wider">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Edisto Island, SC
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              (843) 555-0123
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              hello@edislo.com
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10 pt-8 text-center text-xs text-background/40">
        © {new Date().getFullYear()} Edislo Cleaning LLC. All rights reserved. Edisto Island, South Carolina.
      </div>
    </div>
  </footer>
);

export default Footer;
