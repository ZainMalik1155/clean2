import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Sparkles, Home, Building, TreePine, Paintbrush, ShieldCheck } from "lucide-react";
import serviceResidential from "@/assets/service-residential.jpg";
import serviceVacation from "@/assets/service-vacation.jpg";
import serviceConstruction from "@/assets/service-construction.jpg";
import serviceOutdoor from "@/assets/service-outdoor.jpg";
import serviceMovein from "@/assets/service-movein.jpg";

const services = [
  {
    icon: Home,
    title: "Deep Residential",
    description: "Every surface, every corner — restored to showroom condition. We treat your coastal home with museum-grade care.",
    image: serviceResidential,
    stat: "99.4%",
    statLabel: "Allergen Removal",
  },
  {
    icon: Building,
    title: "Vacation Rental",
    description: "Turnover-ready in hours. We ensure every guest walks into perfection, protecting your 5-star reputation.",
    image: serviceVacation,
    stat: "4hr",
    statLabel: "Avg. Turnaround",
  },
  {
    icon: Paintbrush,
    title: "Post-Construction",
    description: "From renovation dust to move-in ready. Industrial-grade cleaning that reveals the architect's vision.",
    image: serviceConstruction,
    stat: "100%",
    statLabel: "Biodegradable",
  },
  {
    icon: TreePine,
    title: "Outdoor & Yard",
    description: "Pressure washing, patio restoration, and curb appeal that matches your coastal property's grandeur.",
    image: serviceOutdoor,
    stat: "500+",
    statLabel: "Properties Served",
  },
  {
    icon: ShieldCheck,
    title: "Move-In / Move-Out",
    description: "From first impression to final walkthrough — we handle the transition so you don't have to.",
    image: serviceMovein,
    stat: "24/7",
    statLabel: "Availability",
  },
];

const ServicePanel = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden rounded-3xl cursor-pointer"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        animate={{ rotateY: hovered ? 3 : 0, rotateX: hovered ? -2 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-[500px] md:h-[600px] overflow-hidden rounded-3xl"
      >
        {/* Image Background */}
        <img
          src={service.image}
          alt={service.title}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 easing-luxury ${
            hovered ? "scale-110 brightness-50" : "scale-100 brightness-[0.3]"
          }`}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
          <motion.div
            animate={{ y: hovered ? -20 : 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                animate={{ rotate: hovered ? 360 : 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="p-3 rounded-2xl glass-panel"
              >
                <service.icon className="w-6 h-6 text-primary" />
              </motion.div>
              <div className="glass-panel px-4 py-1.5 rounded-full">
                <span className="text-sm font-semibold text-background tabular-nums">{service.stat}</span>
                <span className="text-xs text-background/60 ml-1">{service.statLabel}</span>
              </div>
            </div>

            <h3 className="text-2xl md:text-3xl font-light tracking-tight text-background mb-3">
              {service.title}
            </h3>

            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: hovered ? 1 : 0, height: hovered ? "auto" : 0 }}
              transition={{ duration: 0.4 }}
              className="text-background/70 text-sm leading-relaxed max-w-sm overflow-hidden"
            >
              {service.description}
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="premium-spacing relative" id="services">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary tracking-wide uppercase">Our Services</span>
          </div>
          <h2 className="text-section text-foreground">
            Precision cleaning,
            <br />
            <span className="text-muted-foreground">tailored to luxury.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 3).map((service, i) => (
            <ServicePanel key={service.title} service={service} index={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {services.slice(3).map((service, i) => (
            <ServicePanel key={service.title} service={service} index={i + 3} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
