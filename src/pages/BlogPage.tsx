import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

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

const BlogPage = () => (
  <main className="bg-background">
    <Navbar />
    <section className="pt-32 premium-spacing">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-medium text-primary tracking-wide uppercase mb-4 block">Blog</span>
          <h1 className="text-section text-foreground">
            Insights &
            <br />
            <span className="text-muted-foreground">expertise.</span>
          </h1>
        </motion.div>

        <div className="space-y-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <Link
                to={`/blog/${post.slug}`}
                className="block p-8 rounded-3xl bg-surface hover:shadow-premium transition-all duration-500 easing-luxury group-hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-medium text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </span>
                  <span className="text-xs text-muted-foreground">{post.readTime}</span>
                </div>
                <h2 className="text-xl md:text-2xl font-light tracking-tight text-foreground mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{post.excerpt}</p>
                <span className="text-sm font-medium text-primary flex items-center gap-2">
                  Read Article
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
    <Footer />
  </main>
);

export default BlogPage;
