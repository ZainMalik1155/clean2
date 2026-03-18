import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const reviews = [
  {
    name: "Margaret Aldridge",
    role: "Homeowner, Edisto Beach",
    text: "Edislo transformed our beachfront property after a full season of rentals. The attention to detail is beyond anything we've experienced. Every surface gleams.",
    rating: 5,
  },
  {
    name: "James & Patricia Thornton",
    role: "Vacation Rental Owners",
    text: "We manage 6 properties on the island and Edislo handles all of them. Our guest ratings went from 4.2 to 4.9 within two months. Incredible turnaround.",
    rating: 5,
  },
  {
    name: "Dr. William Chen",
    role: "Plantation Home Owner",
    text: "After our renovation, Edislo did a post-construction clean that was museum-quality. They treated our 200-year-old hardwoods with the respect they deserve.",
    rating: 5,
  },
  {
    name: "Sandra Mitchell",
    role: "Property Manager",
    text: "The professionalism is unmatched. They arrive exactly on time, use eco-friendly products, and the results speak for themselves. A true premium service.",
    rating: 5,
  },
];

const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const review = reviews[current];

  return (
    <section className="premium-spacing bg-surface" id="reviews">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-primary tracking-wide uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-section text-foreground">
            What our clients
            <br />
            <span className="text-muted-foreground">say about us.</span>
          </h2>
        </motion.div>

        <div className="relative">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel-strong rounded-3xl p-10 md:p-16 text-center shadow-premium relative"
          >
            <Quote className="w-10 h-10 text-primary/20 mx-auto mb-8" />
            
            <p className="text-xl md:text-2xl font-light leading-relaxed text-foreground max-w-3xl mx-auto mb-10">
              "{review.text}"
            </p>

            <div className="flex items-center justify-center gap-1 mb-4">
              {Array.from({ length: review.rating }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <Star className="w-5 h-5 text-primary fill-primary" />
                </motion.div>
              ))}
            </div>

            <p className="font-medium text-foreground">{review.name}</p>
            <p className="text-sm text-muted-foreground">{review.role}</p>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length)}
              className="p-3 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-500 easing-luxury ${
                    i === current ? "w-8 bg-primary" : "w-2 bg-border"
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrent((prev) => (prev + 1) % reviews.length)}
              className="p-3 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
