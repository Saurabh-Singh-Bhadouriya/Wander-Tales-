import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Globe, Shield, Users, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function About() {
  const values = [
    { title: 'AI Harmony', description: 'Merging human creativity with machine intelligence to craft better stories.', icon: Sparkles },
    { title: 'Authenticity', description: 'Focusing on real experiences, local culture, and genuine connections.', icon: Heart },
    { title: 'Discovery', description: 'Helping you find the places that aren\'t on the typical tourist map.', icon: Globe },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-bg relative overflow-hidden">
      <div className="absolute inset-0 natural-dots opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-24">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
           >
              <h1 className="text-6xl md:text-8xl font-serif font-bold text-brand-heading mb-8 tracking-tight leading-tight">
                Reimagining the way we <span className="text-brand-green italic">Travel.</span>
              </h1>
              <p className="text-xl text-brand-text leading-relaxed opacity-80">
                WanderTales AI was born from a simple idea: that every traveler has a story worth telling, and every journey deserves a perfect plan. By combining the power of generative AI with personal passion, we're building the future of travel exploration.
              </p>
           </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-32">
           {values.map((v, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="p-12 rounded-[3.5rem] bg-white border border-brand-border shadow-sm hover:shadow-xl hover:shadow-brand-muted/20 transition-all group"
             >
                <div className="w-16 h-16 bg-brand-tan rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                   <v.icon className="w-8 h-8 text-brand-green" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-brand-heading mb-4">{v.title}</h3>
                <p className="text-brand-text leading-relaxed font-sans opacity-70">{v.description}</p>
             </motion.div>
           ))}
        </div>

        <div className="relative rounded-[5rem] bg-brand-heading overflow-hidden p-12 md:p-32 text-center border border-white/10">
           <div className="absolute inset-0 opacity-10 pointer-events-none grayscale contrast-150">
              <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80" className="w-full h-full object-cover" />
           </div>
           
           <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">Join the Journey</h2>
              <p className="text-white/60 mb-12 text-lg leading-relaxed max-w-2xl mx-auto">
                We're a small team of travelers, designers, and engineers based in various corners of the world. Join our community and start crafting your stories today.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                 <Button className="rounded-full px-12 py-6 bg-brand-green text-white hover:bg-brand-green/90 shadow-2xl shadow-brand-green/30 font-bold uppercase tracking-widest text-sm">Sign Up Now</Button>
                 <Button variant="outline" className="rounded-full px-12 py-6 text-white border-white/20 hover:bg-white/10 font-bold uppercase tracking-widest text-sm">Our Manifesto</Button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
