import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import kitchenClean from "@/assets/kitchen-clean.jpg";
import kitchenDirty from "@/assets/kitchen-dirty.jpg";
import bathroomClean from "@/assets/bathroom-clean.jpg";
import bathroomDirty from "@/assets/bathroom-dirty.jpg";

const comparisons = [
  { clean: kitchenClean, dirty: kitchenDirty, label: "Luxury Kitchen" },
  { clean: bathroomClean, dirty: bathroomDirty, label: "Master Bathroom" },
];

const BeforeAfterSlider = ({ clean, dirty, label }: { clean: string; dirty: string; label: string }) => {
  const [sliderValue, setSliderValue] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderValue((x / rect.width) * 100);
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className="relative aspect-video overflow-hidden rounded-3xl cursor-col-resize select-none shadow-premium"
        onMouseMove={(e) => handleMove(e.clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      >
        {/* Clean (bottom layer) */}
        <img
          src={clean}
          alt={`${label} after cleaning`}
          className="absolute inset-0 w-full h-full object-cover saturate-[1.1] brightness-105"
        />

        {/* Dirty (top layer, clipped) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
        >
          <img
            src={dirty}
            alt={`${label} before cleaning`}
            className="absolute inset-0 w-full h-full object-cover grayscale-[0.3] brightness-[0.85]"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          />
        </div>

        {/* Slider Line */}
        <div
          className="absolute top-0 bottom-0 w-px bg-background/80 z-10"
          style={{ left: `${sliderValue}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-panel-strong flex items-center justify-center shadow-premium">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7 4L3 10L7 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-foreground" />
              <path d="M13 4L17 10L13 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-foreground" />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-6 left-6 z-10 glass-panel px-4 py-2 rounded-full">
          <span className="text-xs font-semibold uppercase tracking-wider text-foreground">Before</span>
        </div>
        <div className="absolute top-6 right-6 z-10 glass-panel px-4 py-2 rounded-full">
          <span className="text-xs font-semibold uppercase tracking-wider text-foreground">After</span>
        </div>
      </div>
      <p className="text-center text-sm text-muted-foreground font-medium">{label}</p>
    </div>
  );
};

const BeforeAfterSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="premium-spacing bg-surface" id="before-after">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium text-primary tracking-wide uppercase mb-4 block">
            The Transformation
          </span>
          <h2 className="text-section text-foreground">
            See the difference.
            <br />
            <span className="text-muted-foreground">Feel the standard.</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-body-lg max-w-lg mx-auto">
            Drag the slider to reveal the transformation. Same space, same angle — just our expertise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {comparisons.map((comp) => (
            <motion.div
              key={comp.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <BeforeAfterSlider {...comp} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
