import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const posts = [
  {
    slug: "why-eco-cleaning-matters",
    title: "Why Eco-Friendly Cleaning Matters for Coastal Properties",
    excerpt: "Discover how biodegradable products protect both your home and Edisto's delicate ecosystem.",
    date: "March 12, 2026",
    category: "Sustainability",
    readTime: "5 min read",
  },
  {
    slug: "vacation-rental-turnover-tips",
    title: "5 Vacation Rental Turnover Tips That Boost Your Rating",
    excerpt: "From scent selection to linen folding techniques — the details that earn 5-star reviews.",
    date: "February 28, 2026",
    category: "Vacation Rentals",
    readTime: "4 min read",
  },
  {
    slug: "post-construction-guide",
    title: "The Complete Guide to Post-Construction Cleaning",
    excerpt: "What homeowners need to know before their renovation team packs up.",
    date: "February 15, 2026",
    category: "Guides",
    readTime: "7 min read",
  },
];

const BlogPreviewSection = () => (
  <section className="premium-spacing bg-surface" id="blog">
    <div className="mx-auto max-w-6xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6"
      >
        <div>
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary tracking-wide uppercase">Blog</span>
          </div>
          <h2 className="text-section text-foreground">
            Insights &
            <br />
            <span className="text-muted-foreground">expertise.</span>
          </h2>
        </div>
        <Link to="/blog">
          <Button variant="hero-outline" size="lg" className="group">
            View All Articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="group"
          >
            <Link
              to={`/blog/${post.slug}`}
              className="flex flex-col h-full p-8 rounded-3xl bg-background hover:shadow-premium transition-all duration-500 easing-luxury group-hover:-translate-y-2"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xs font-medium text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
                  {post.category}
                </span>
              </div>

              <h3 className="text-lg font-medium tracking-tight text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
                {post.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {post.date}
                </span>
                <span>{post.readTime}</span>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default BlogPreviewSection;
