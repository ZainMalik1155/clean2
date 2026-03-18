import { motion, useInView } from "framer-motion";
import { useRef, useState, useMemo } from "react";
import { Calculator, Home, Layers, Zap } from "lucide-react";

const cleaningTypes = [
  { label: "Standard", multiplier: 1, icon: "✨" },
  { label: "Deep Clean", multiplier: 1.8, icon: "🧹" },
  { label: "Move-Out", multiplier: 2.2, icon: "📦" },
  { label: "Post-Construction", multiplier: 2.8, icon: "🏗️" },
];

const CostEstimator = () => {
  const [rooms, setRooms] = useState(3);
  const [sqft, setSqft] = useState(2000);
  const [cleaningType, setCleaningType] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const price = useMemo(() => {
    const base = 89;
    const roomCost = rooms * 35;
    const sqftCost = (sqft / 500) * 25;
    return Math.round((base + roomCost + sqftCost) * cleaningTypes[cleaningType].multiplier);
  }, [rooms, sqft, cleaningType]);

  const cleanLevel = useMemo(() => {
    if (cleaningType >= 3) return { label: "Heavy Duty", color: "text-destructive", pct: 95 };
    if (cleaningType >= 2) return { label: "Deep Clean Required", color: "text-primary", pct: 75 };
    if (cleaningType >= 1) return { label: "Moderate Clean", color: "text-primary", pct: 55 };
    return { label: "Light Clean", color: "text-muted-foreground", pct: 30 };
  }, [cleaningType]);

  return (
    <section className="premium-spacing relative overflow-hidden" id="estimator">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />
      
      <div className="mx-auto max-w-5xl px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Calculator className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary tracking-wide uppercase">
              AI Cost Estimator
            </span>
          </div>
          <h2 className="text-section text-foreground">
            Instant pricing.
            <br />
            <span className="text-muted-foreground">No surprises.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel-strong rounded-3xl p-8 md:p-12 shadow-premium"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Controls */}
            <div className="space-y-10">
              {/* Rooms */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Home className="w-4 h-4 text-primary" />
                  <label className="text-sm font-medium text-foreground">Rooms</label>
                  <span className="ml-auto text-2xl font-light tabular-nums text-foreground">{rooms}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={rooms}
                  onChange={(e) => setRooms(Number(e.target.value))}
                  className="w-full h-1 bg-border rounded-full appearance-none cursor-pointer accent-primary"
                  style={{ accentColor: "hsl(199, 89%, 48%)" }}
                />
                <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                  <span>1</span><span>10</span>
                </div>
              </div>

              {/* Square Footage */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="w-4 h-4 text-primary" />
                  <label className="text-sm font-medium text-foreground">Square Footage</label>
                  <span className="ml-auto text-2xl font-light tabular-nums text-foreground">{sqft.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={8000}
                  step={100}
                  value={sqft}
                  onChange={(e) => setSqft(Number(e.target.value))}
                  className="w-full h-1 bg-border rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: "hsl(199, 89%, 48%)" }}
                />
                <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                  <span>500 sqft</span><span>8,000 sqft</span>
                </div>
              </div>

              {/* Cleaning Type */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-4 h-4 text-primary" />
                  <label className="text-sm font-medium text-foreground">Cleaning Type</label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {cleaningTypes.map((type, i) => (
                    <motion.button
                      key={type.label}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCleaningType(i)}
                      className={`p-4 rounded-2xl text-left transition-all duration-500 easing-luxury ${
                        cleaningType === i
                          ? "bg-primary text-primary-foreground shadow-glow"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }`}
                    >
                      <span className="text-lg mb-1 block">{type.icon}</span>
                      <span className="text-sm font-medium">{type.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Result */}
            <div className="flex flex-col items-center justify-center text-center">
              {/* Cleanliness Gauge */}
              <div className="relative w-48 h-48 mb-8">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(var(--border))" strokeWidth="6" />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={264}
                    animate={{ strokeDashoffset: 264 - (264 * cleanLevel.pct) / 100 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-light tabular-nums text-foreground">{cleanLevel.pct}%</span>
                  <span className="text-xs text-muted-foreground mt-1">Intensity</span>
                </div>
              </div>

              <span className={`text-sm font-medium ${cleanLevel.color} mb-6`}>
                {cleanLevel.label}
              </span>

              <div className="glass-panel rounded-3xl p-8 w-full">
                <span className="text-sm text-muted-foreground block mb-2">Estimated Cost</span>
                <motion.span
                  key={price}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-5xl font-extralight tracking-tight text-foreground tabular-nums block"
                >
                  ${price}
                </motion.span>
                <span className="text-xs text-muted-foreground mt-2 block">
                  Starting from • Final quote after walkthrough
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CostEstimator;
