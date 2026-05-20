import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, MapPin, Calendar, Compass, Info } from 'lucide-react';
import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-brand-bg">
      {/* Background Decor */}
      <div className="absolute inset-0 natural-dots opacity-10 pointer-events-none" />
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[50%] bg-brand-green/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[50%] bg-brand-tan/50 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-2 bg-brand-tan border border-brand-muted/30 rounded-full text-brand-green text-xs font-bold uppercase tracking-widest mb-8">
              <Sparkles className="w-3.5 h-3.5 mr-2" />
              AI-Powered Travel Tales
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-brand-heading leading-tight mb-8 tracking-tight">
              The Art of <br />
              <span className="text-brand-green italic">Wandering.</span>
            </h1>
            <p className="text-lg text-brand-text mb-10 leading-relaxed max-w-xl opacity-80">
              Beyond the maps and tourist traps lies a world of whispers. Let our AI curate your next authentic journey through hidden gems and local secrets.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Button size="lg" className="rounded-full shadow-xl shadow-brand-green/20">
                Explore Destinations
              </Button>
              <Button variant="outline" size="lg" className="rounded-full">
                AI Trip Planner
              </Button>
            </div>

            <div className="mt-16 flex items-center space-x-10 text-xs font-bold uppercase tracking-widest text-brand-muted">
              <div className="flex flex-col">
                <span className="text-2xl font-serif text-brand-heading">10k+</span>
                <span>Travelers</span>
              </div>
              <div className="w-px h-8 bg-brand-border" />
              <div className="flex flex-col">
                <span className="text-2xl font-serif text-brand-heading">500+</span>
                <span>Hidden Gems</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-brand-green border border-brand-border translate-x-4 translate-y-4 rounded-[3rem] opacity-10 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500" />
              <div className="relative bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-brand-border">
                <img
                  src="https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80"
                  alt="Travel Backdrop"
                  className="w-full aspect-[4/5] object-cover"
                />
                
                {/* Floating UI Elements */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="absolute bottom-8 left-8 right-8 p-8 bg-white/90 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/50"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-brand-green rounded-full flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-lg text-brand-heading">Sapphire Grotto</h4>
                        <p className="text-[10px] uppercase font-bold tracking-widest text-brand-muted">Kotor, Montenegro</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-8 right-8 px-4 py-2 bg-brand-heading text-white rounded-full shadow-xl flex items-center space-x-2 border border-white/20"
                >
                  <Sparkles className="w-3.5 h-3.5 text-brand-green" />
                  <span className="font-bold text-[10px] uppercase tracking-widest">AI Select</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
