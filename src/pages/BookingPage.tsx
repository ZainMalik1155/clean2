import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Home, Sparkles, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const cleaningOptions = [
  { label: "Deep Residential", price: "$249+" },
  { label: "Vacation Rental Turnover", price: "$189+" },
  { label: "Post-Construction", price: "$499+" },
  { label: "Move-In / Move-Out", price: "$399+" },
  { label: "Outdoor & Yard", price: "$349+" },
];

const BookingPage = () => {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "",
    service: "", date: "", time: "", rooms: "3", notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.service || !form.date) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitted(true);
    toast({ title: "Booking confirmed!", description: "We'll send a confirmation email shortly." });
  };

  if (submitted) {
    return (
      <main className="bg-background">
        <Navbar />
        <section className="pt-32 premium-spacing">
          <div className="mx-auto max-w-lg px-6 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
            </motion.div>
            <h1 className="text-section text-foreground mb-4">Booking Confirmed!</h1>
            <p className="text-muted-foreground text-body-lg">
              We've received your booking request. Check your email for confirmation details.
            </p>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="bg-background">
      <Navbar />
      <section className="pt-32 premium-spacing">
        <div className="mx-auto max-w-3xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium text-primary tracking-wide uppercase mb-4 block">Booking</span>
            <h1 className="text-section text-foreground">
              Schedule your
              <br />
              <span className="text-muted-foreground">cleaning.</span>
            </h1>
          </motion.div>

          {/* Progress */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-500 ${
                  step >= s ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-12 h-px transition-all duration-500 ${step > s ? "bg-primary" : "bg-border"}`} />}
              </div>
            ))}
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="glass-panel-strong rounded-3xl p-8 md:p-12 shadow-premium"
          >
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-light text-foreground flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Select Service
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  {cleaningOptions.map((opt) => (
                    <motion.button
                      key={opt.label}
                      type="button"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setForm({ ...form, service: opt.label })}
                      className={`p-5 rounded-2xl text-left flex justify-between items-center transition-all duration-500 ${
                        form.service === opt.label
                          ? "bg-primary text-primary-foreground shadow-glow"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }`}
                    >
                      <span className="font-medium">{opt.label}</span>
                      <span className="text-sm opacity-70">{opt.price}</span>
                    </motion.button>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="hero"
                  size="xl"
                  className="w-full mt-4"
                  onClick={() => form.service && setStep(2)}
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-light text-foreground flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Date & Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Preferred Date *</label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Preferred Time</label>
                    <select
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="">Select time</option>
                      <option value="morning">Morning (7AM - 11AM)</option>
                      <option value="afternoon">Afternoon (12PM - 4PM)</option>
                      <option value="evening">Evening (4PM - 7PM)</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">
                      <Home className="w-3 h-3 inline mr-1" />
                      Number of Rooms
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={form.rooms}
                      onChange={(e) => setForm({ ...form, rooms: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Address</label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="Property address"
                      maxLength={200}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Special Notes</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    rows={3}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                    placeholder="Any special instructions..."
                    maxLength={500}
                  />
                </div>
                <div className="flex gap-3">
                  <Button type="button" variant="outline" size="xl" onClick={() => setStep(1)} className="flex-1">
                    Back
                  </Button>
                  <Button type="button" variant="hero" size="xl" className="flex-1" onClick={() => form.date && setStep(3)}>
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-light text-foreground flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Your Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Full Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="Your name"
                      maxLength={100}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="you@email.com"
                      maxLength={255}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Phone</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="(843) 555-0123"
                    maxLength={20}
                  />
                </div>

                {/* Summary */}
                <div className="bg-surface rounded-2xl p-6 space-y-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Booking Summary</p>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Service</span><span className="text-foreground font-medium">{form.service}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Date</span><span className="text-foreground font-medium">{form.date}</span></div>
                  {form.time && <div className="flex justify-between text-sm"><span className="text-muted-foreground">Time</span><span className="text-foreground font-medium capitalize">{form.time}</span></div>}
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">Rooms</span><span className="text-foreground font-medium">{form.rooms}</span></div>
                </div>

                <div className="flex gap-3">
                  <Button type="button" variant="outline" size="xl" onClick={() => setStep(2)} className="flex-1">
                    Back
                  </Button>
                  <Button variant="hero" size="xl" type="submit" className="flex-1">
                    Confirm Booking
                  </Button>
                </div>
              </motion.div>
            )}
          </motion.form>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default BookingPage;
