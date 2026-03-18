import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import StatsSection from "@/components/StatsSection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import CostEstimator from "@/components/CostEstimator";
import ReviewsSection from "@/components/ReviewsSection";
import FAQSection from "@/components/FAQSection";
import BlogPreviewSection from "@/components/BlogPreviewSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <main className="bg-background">
    <Navbar />
    <HeroSection />
    <ServicesSection />
    <StatsSection />
    <BeforeAfterSection />
    <CostEstimator />
    <ReviewsSection />
    <FAQSection />
    <BlogPreviewSection />
    <CTASection />
    <Footer />
  </main>
);

export default Index;
