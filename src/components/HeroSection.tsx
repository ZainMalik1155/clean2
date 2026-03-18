import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowDown, Play } from "lucide-react";
import heroCleaning from "@/assets/hero-cleaning.jpg";

const FloatingBubble = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
    transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut" }}
    className={`absolute rounded-full bg-background/10 backdrop-blur-xl border border-background/20 ${className}`}
  />
);

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      {/* Image Background */}
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src={heroCleaning}
          alt="Professional cleaning team at work in a luxury coastal kitchen"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
      </motion.div>

      {/* Floating Glass Elements */}
      <FloatingBubble className="w-32 h-32 top-[20%] left-[10%]" delay={0} />
      <FloatingBubble className="w-20 h-20 top-[60%] right-[15%]" delay={1.5} />
      <FloatingBubble className="w-16 h-16 bottom-[30%] left-[25%]" delay={2.5} />

      {/* Content */}
      <motion.div
        style={{ opacity, y }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm font-medium text-background/90 tracking-wide">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-ring" />
            Edisto Island's Premier Cleaning Service
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          className="text-hero text-background max-w-5xl"
        >
          THE STANDARD
          <br />
          OF{" "}
          <span className="text-primary font-light italic">PRISTINE</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
          className="mt-6 text-body-lg text-background/70 max-w-xl font-light"
        >
          We don't just clean — we restore your sanctuary to its original intent.
          Precision cleaning for the Edisto coastline.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.1 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Link to="/booking">
            <Button variant="hero" size="xl" className="group">
              Get a Free Estimate
              <motion.span
                className="inline-block"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </Button>
          </Link>
          <Link to="/portfolio">
            <Button variant="hero-outline" size="xl" className="border-background/30 text-background hover:bg-background hover:text-foreground">
              <Play className="w-4 h-4" />
              View Our Work
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-background/50 uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown className="w-4 h-4 text-background/50" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
