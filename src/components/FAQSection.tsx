import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "What areas do you serve on Edisto Island?",
    a: "We serve all of Edisto Island and Edisto Beach, including Wyndham Ocean Ridge, Fairfield Ocean Ridge, and surrounding communities. We also extend service to neighboring Kiawah and Seabrook upon request.",
  },
  {
    q: "Are your cleaning products safe for pets and children?",
    a: "Absolutely. We use 100% biodegradable, EPA-approved cleaning products that are safe for families, pets, and the delicate coastal ecosystem. We can also accommodate specific product requests or allergies.",
  },
  {
    q: "How quickly can you turn over a vacation rental?",
    a: "Our standard vacation rental turnover is completed within 4 hours for properties up to 3,000 sq ft. For larger properties or deep cleans, we deploy additional team members to maintain our speed guarantee.",
  },
  {
    q: "Do you offer recurring cleaning schedules?",
    a: "Yes — we offer weekly, bi-weekly, and monthly recurring plans with priority scheduling and discounted rates. Recurring clients also receive complimentary seasonal deep cleans twice per year.",
  },
  {
    q: "What's included in a deep residential clean?",
    a: "Everything. Baseboards, ceiling fans, inside cabinets, appliance interiors, window tracks, light fixtures, upholstery freshening, and detailed bathroom and kitchen sanitization. We provide a 40-point inspection checklist.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Edislo Cleaning LLC is fully licensed, bonded, and insured in the state of South Carolina. All team members undergo thorough background checks and are covered under our comprehensive liability policy.",
  },
  {
    q: "How do I get an accurate quote?",
    a: "Use our online cost estimator for an instant ballpark figure, then schedule a free walkthrough for a precise, no-obligation quote. We assess square footage, condition, and any special requirements before finalizing pricing.",
  },
];

const FAQItem = ({ faq, index }: { faq: typeof faqs[0]; index: number }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-6 rounded-2xl bg-background hover:shadow-premium transition-all duration-500 easing-luxury group"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-base font-medium text-foreground group-hover:text-primary transition-colors pr-4">
            {faq.q}
          </h3>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0 mt-0.5"
          >
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          </motion.div>
        </div>
        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0, marginTop: open ? 12 : 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
        </motion.div>
      </button>
    </motion.div>
  );
};

const FAQSection = () => (
  <section className="premium-spacing" id="faq">
    <div className="mx-auto max-w-3xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16"
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <HelpCircle className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-primary tracking-wide uppercase">FAQ</span>
        </div>
        <h2 className="text-section text-foreground">
          Common questions,
          <br />
          <span className="text-muted-foreground">clear answers.</span>
        </h2>
      </motion.div>

      <div className="space-y-3 bg-surface rounded-3xl p-4 md:p-6">
        {faqs.map((faq, i) => (
          <FAQItem key={i} faq={faq} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default FAQSection;
