import React, { useEffect, useState } from 'react';
import { Hero } from '../components/layout/Hero';
import { BlogCard } from '../components/common/BlogCard';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { BlogPost } from '../types';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Compass, Shield, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export function Home() {
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(6));
        const snapshot = await getDocs(q);
        const posts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost));
        setFeaturedPosts(posts);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const categories = [
    { name: 'Adventure', icon: Zap, color: 'bg-brand-tan text-brand-green', border: 'border-brand-muted/30' },
    { name: 'Beaches', icon: Compass, color: 'bg-brand-tan text-brand-green', border: 'border-brand-muted/30' },
    { name: 'Mountains', icon: Shield, color: 'bg-brand-tan text-brand-green', border: 'border-brand-muted/30' },
    { name: 'Luxury', icon: Sparkles, color: 'bg-brand-tan text-brand-green', border: 'border-brand-muted/30' },
  ];

  return (
    <main>
      <Hero />

      {/* Categories */}
      <section className="py-24 bg-white relative">
        <div className="absolute inset-0 natural-dots opacity-5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-brand-heading mb-4 tracking-tight">Explore by Vibe</h2>
            <p className="text-brand-text max-w-2xl mx-auto opacity-70">Find your next adventure based on your travel style and preferences.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className={`p-8 rounded-[2.5rem] border ${cat.border} ${cat.color} flex flex-col items-center text-center cursor-pointer transition-all hover:shadow-xl hover:shadow-brand-muted/20 bg-white group`}
              >
                <div className={`p-4 rounded-2xl bg-brand-tan text-brand-green mb-4 group-hover:scale-110 transition-transform`}>
                  <cat.icon className="w-8 h-8" />
                </div>
                <h3 className="font-serif font-bold text-brand-heading text-xl">{cat.name}</h3>
                <p className="text-[10px] uppercase font-bold tracking-widest text-brand-muted mt-2">Discover 20+ stories</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="py-32 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
            <div className="max-w-xl">
              <h2 className="text-5xl font-serif font-bold text-brand-heading mb-6 tracking-tight">
                Curated <span className="text-brand-green italic underline decoration-brand-tan underline-offset-8">Tales</span>
              </h2>
              <p className="text-brand-text opacity-70 leading-relaxed">Latest whispers from our global community of adventurers and AI curators.</p>
            </div>
            <Link to="/destinations">
              <Button variant="outline" className="rounded-full px-8 group font-bold text-xs uppercase tracking-widest">
                View All Stories
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map(i => (
                <div key={i} className="h-96 bg-gray-100 rounded-3xl animate-pulse" />
              ))
            ) : featuredPosts.length > 0 ? (
              featuredPosts.map((post, idx) => (
                <BlogCard key={post.id} post={post} index={idx} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                <Sparkles className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900">No stories found</h3>
                <p className="text-gray-500 mt-2">Be the first to share a story with the world!</p>
                <Link to="/dashboard" className="mt-6 inline-block">
                  <Button variant="primary">Start Writing</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* AI CTA Section */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-brand-heading rounded-[4rem] overflow-hidden p-12 md:p-24 text-center border border-brand-border">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-full h-full natural-dots" />
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/20 blur-[150px] rounded-full" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-brand-green text-xs font-bold uppercase tracking-[0.2em] mb-10 border border-white/10">
                <Sparkles className="w-3.5 h-3.5 mr-2" />
                Experience Travel AI
              </div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-10 leading-tight">
                Not sure where to go? <br />
                Let our AI <span className="text-brand-green italic">curate</span> it.
              </h2>
              <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto leading-relaxed font-sans">
                Just give us a destination and a vibe, and we'll craft a personalized day-by-day plan tailored specifically to your interests and budget.
              </p>
              <Link to="/planner">
                <Button size="lg" className="rounded-full px-12 py-6 bg-brand-green text-white hover:bg-brand-green/90 shadow-2xl shadow-brand-green/30 font-bold uppercase tracking-widest text-sm">
                  Start Planning Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 bg-white border-t border-brand-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold text-brand-heading mb-6 tracking-tight">Stay Inspired</h2>
          <p className="text-brand-text opacity-70 mb-10 text-lg leading-relaxed">Monthly curation of hidden gems and travel hacks delivered to your inbox.</p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 max-w-xl mx-auto relative group">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-8 py-5 bg-brand-tan border border-brand-muted/30 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all shadow-sm font-sans"
            />
            <Button size="lg" className="rounded-full px-10">Join Us</Button>
          </div>
          <p className="text-[10px] uppercase tracking-widest font-bold text-brand-muted mt-8">We respect your privacy. No spam, ever.</p>
        </div>
      </section>
    </main>
  );
}
