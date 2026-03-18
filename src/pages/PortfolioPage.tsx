import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import kitchenClean from "@/assets/kitchen-clean.jpg";
import kitchenDirty from "@/assets/kitchen-dirty.jpg";
import bathroomClean from "@/assets/bathroom-clean.jpg";
import bathroomDirty from "@/assets/bathroom-dirty.jpg";
import edistoAerial from "@/assets/edisto-aerial.jpg";
import serviceResidential from "@/assets/service-residential.jpg";
import serviceVacation from "@/assets/service-vacation.jpg";
import serviceConstruction from "@/assets/service-construction.jpg";
import serviceOutdoor from "@/assets/service-outdoor.jpg";
import serviceMovein from "@/assets/service-movein.jpg";

const projects = [
  {
    title: "Oceanfront Estate Deep Clean",
    category: "Deep Residential",
    image: kitchenClean,
    gallery: [kitchenClean, serviceResidential],
    description: "A complete deep clean of this 4,500 sqft beachfront estate. Every surface restored to pristine condition after a full rental season.",
  },
  {
    title: "Beachside Villa Turnover",
    category: "Vacation Rental",
    image: serviceVacation,
    gallery: [serviceVacation, bathroomClean],
    description: "Rapid turnover for a luxury 5-bedroom vacation villa. Guest-ready in under 4 hours with our specialized team.",
  },
  {
    title: "Historic Plantation Restoration",
    category: "Post-Construction",
    image: serviceConstruction,
    gallery: [serviceConstruction, serviceMovein],
    description: "Post-renovation deep clean of a 200-year-old plantation home. Delicate care for historic hardwoods and original fixtures.",
  },
  {
    title: "Coastal Estate Exterior",
    category: "Outdoor & Yard",
    image: serviceOutdoor,
    gallery: [serviceOutdoor, edistoAerial],
    description: "Complete exterior restoration including pressure washing, deck treatment, and patio stone cleaning for a waterfront property.",
  },
  {
    title: "Luxury Condo Move-Out",
    category: "Move-In / Move-Out",
    image: serviceMovein,
    gallery: [serviceMovein, bathroomClean],
    description: "Full move-out clean for a high-end condo, including appliance interiors, cabinet sanitization, and floor deep treatment.",
  },
  {
    title: "Master Bath Transformation",
    category: "Deep Residential",
    image: bathroomClean,
    gallery: [bathroomClean, bathroomDirty],
    description: "Detailed bathroom restoration featuring glass de-scaling, grout whitening, and chrome polishing to like-new condition.",
  },
];

const PortfolioCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => setModalOpen(true)}
        className="relative aspect-[4/3] overflow-hidden rounded-3xl cursor-pointer group shadow-premium"
      >
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 easing-luxury group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
        <div className="absolute bottom-6 left-6 right-6">
          <span className="text-xs font-medium text-primary uppercase tracking-wider">{project.category}</span>
          <h3 className="text-xl font-light text-background mt-1">{project.title}</h3>
        </div>
      </motion.div>

      {modalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-foreground/80 backdrop-blur-2xl"
          onClick={() => setModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-background shadow-premium max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full glass-panel-strong"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
            <img
              src={project.image}
              alt={project.title}
              className="w-full aspect-video object-cover"
            />
            <div className="p-8">
              <span className="text-xs font-medium text-primary uppercase tracking-wider">{project.category}</span>
              <h3 className="text-2xl font-light text-foreground mt-1 mb-3">{project.title}</h3>
              <p className="text-muted-foreground mb-6">{project.description}</p>
              <div className="grid grid-cols-2 gap-4">
                {project.gallery.map((img, i) => (
                  <img key={i} src={img} alt="" className="rounded-2xl w-full aspect-video object-cover" />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

const PortfolioPage = () => (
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
          <span className="text-sm font-medium text-primary tracking-wide uppercase mb-4 block">Portfolio</span>
          <h1 className="text-section text-foreground">
            Our finest
            <br />
            <span className="text-muted-foreground">transformations.</span>
          </h1>
          <p className="mt-4 text-muted-foreground text-body-lg max-w-lg mx-auto">
            Click any project to explore the full case study.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <PortfolioCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
    <Footer />
  </main>
);

export default PortfolioPage;
