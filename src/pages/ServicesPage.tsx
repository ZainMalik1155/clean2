import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Home, Building, Paintbrush, TreePine, ShieldCheck, ChevronDown, ArrowRight, Sparkles } from "lucide-react";
import serviceResidential from "@/assets/service-residential.jpg";
import serviceVacation from "@/assets/service-vacation.jpg";
import serviceConstruction from "@/assets/service-construction.jpg";
import serviceOutdoor from "@/assets/service-outdoor.jpg";
import serviceMovein from "@/assets/service-movein.jpg";

const services = [
  {
    icon: Home,
    title: "Deep Residential Cleaning",
    tagline: "Every surface restored to showroom condition",
    description: "Our flagship service. We methodically deep-clean every room in your home using hospital-grade, biodegradable products. From baseboards to ceiling fans, no detail is overlooked.",
    features: ["Kitchen degreasing & sanitization", "Bathroom deep-clean with mold prevention", "Hardwood floor treatment", "Window & mirror polishing", "Upholstery freshening"],
    price: "From $249",
    image: serviceResidential,
  },
  {
    icon: Building,
    title: "Vacation Rental Turnover",
    tagline: "5-star ready between every guest",
    description: "Speed and thoroughness, guaranteed. We prepare your rental for the next guest with military precision, protecting your property's reputation and your revenue.",
    features: ["Linen change & bed making", "Full kitchen reset", "Bathroom restock & sanitize", "Living area refresh", "Damage inspection report"],
    price: "From $189",
    image: serviceVacation,
  },
  {
    icon: Paintbrush,
    title: "Post-Construction Cleaning",
    tagline: "From renovation dust to move-in ready",
    description: "Construction leaves behind more than memories. Our industrial-grade post-construction service removes every particle of dust, debris, and residue.",
    features: ["Heavy-duty dust removal", "Paint splatter cleanup", "Grout & tile restoration", "Air vent deep cleaning", "Final inspection walkthrough"],
    price: "From $499",
    image: serviceConstruction,
  },
  {
    icon: TreePine,
    title: "Outdoor & Yard Maintenance",
    tagline: "Curb appeal that matches your property's value",
    description: "Your exterior is the first impression. We handle pressure washing, patio cleaning, pool deck maintenance, and landscape tidying to keep your property pristine.",
    features: ["Pressure washing (decks, driveways)", "Patio furniture cleaning", "Pool deck maintenance", "Gutter cleaning", "Exterior window washing"],
    price: "From $349",
    image: serviceOutdoor,
  },
  {
    icon: ShieldCheck,
    title: "Move-In / Move-Out",
    tagline: "Seamless transitions, zero stress",
    description: "Whether you're welcoming a new chapter or closing one, we ensure the space is immaculate. Perfect for real estate transactions and tenant turnovers.",
    features: ["Complete interior deep clean", "Appliance cleaning (inside & out)", "Cabinet & closet wipe-down", "Floor deep treatment", "Final walkthrough support"],
    price: "From $399",
    image: serviceMovein,
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-premium"
    >
      {/* Image Side */}
      <div className={`relative h-64 lg:h-auto min-h-[400px] overflow-hidden ${index % 2 === 1 ? "lg:order-2" : ""}`}>
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700 easing-luxury"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent lg:bg-gradient-to-r" />
        <div className="absolute bottom-6 left-6 glass-panel px-4 py-2 rounded-full">
          <span className="text-sm font-semibold text-foreground">{service.price}</span>
        </div>
      </div>

      {/* Content Side */}
      <div className={`p-8 lg:p-12 bg-background flex flex-col justify-center ${index % 2 === 1 ? "lg:order-1" : ""}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-primary/10">
            <service.icon className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xs font-medium text-primary uppercase tracking-wider">{service.tagline}</span>
        </div>

        <h3 className="text-2xl md:text-3xl font-light tracking-tight text-foreground mb-4">
          {service.title}
        </h3>

        <p className="text-muted-foreground leading-relaxed mb-6">
          {service.description}
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-sm font-medium text-primary mb-4 group"
        >
          {expanded ? "Hide Details" : "View Details"}
          <motion.div animate={{ rotate: expanded ? 180 : 0 }}>
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>

        <motion.div
          initial={false}
          animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
          className="overflow-hidden"
        >
          <ul className="space-y-2 mb-6">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="w-3 h-3 text-primary" />
                {f}
              </li>
            ))}
          </ul>
        </motion.div>

        <Link to="/booking" className="inline-block">
          <Button variant="hero" size="lg" className="group">
            Book This Service
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

const ServicesPage = () => (
  <main className="bg-background">
    <Navbar />
    <section className="pt-32 premium-spacing">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium text-primary tracking-wide uppercase mb-4 block">Our Services</span>
          <h1 className="text-section text-foreground">
            Every service, engineered
            <br />
            <span className="text-muted-foreground">for perfection.</span>
          </h1>
        </motion.div>

        <div className="space-y-8">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
    <Footer />
  </main>
);

export default ServicesPage;
