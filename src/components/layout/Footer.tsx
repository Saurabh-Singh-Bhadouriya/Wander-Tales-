import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Instagram, Twitter, Facebook, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-brand-border pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-8">
              <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center transform group hover:rotate-12 transition-transform">
                <div className="w-4 h-4 bg-white rotate-45" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight text-brand-heading">
                WanderTales <span className="text-brand-green italic">AI</span>
              </span>
            </Link>
            <p className="text-brand-text opacity-70 text-sm leading-relaxed mb-10">
              Beyond the path lies the story. Empowering travelers through the marriage of storytelling and artificial intelligence.
            </p>
            <div className="flex space-x-4">
              <SocialIcon icon={Twitter} />
              <SocialIcon icon={Instagram} />
              <SocialIcon icon={Mail} />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-8">Explore</h4>
            <ul className="space-y-4 text-sm font-bold text-brand-heading">
              <li><Link to="/destinations" className="hover:text-brand-green transition-colors">Popular Tales</Link></li>
              <li><Link to="/destinations" className="hover:text-brand-green transition-colors">Featured Stores</Link></li>
              <li><Link to="/destinations" className="hover:text-brand-green transition-colors">Hidden Gems</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-8">Resources</h4>
            <ul className="space-y-4 text-sm font-bold text-brand-heading">
              <li><Link to="/planner" className="hover:text-brand-green transition-colors">AI Trip Planner</Link></li>
              <li><Link to="/planner" className="hover:text-brand-green transition-colors">Route Genie</Link></li>
              <li><Link to="/planner" className="hover:text-brand-green transition-colors">Budget Curator</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] text-brand-muted mb-8">Company</h4>
            <ul className="space-y-4 text-sm font-bold text-brand-heading">
              <li><Link to="/about" className="hover:text-brand-green transition-colors">Our Manifesto</Link></li>
              <li><Link to="/about" className="hover:text-brand-green transition-colors">Privacy</Link></li>
              <li><Link to="/about" className="hover:text-brand-green transition-colors">Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-border flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          <p className="text-[10px] uppercase tracking-widest font-bold text-brand-muted">
            © {new Date().getFullYear()} WanderTales AI. Rooted in Curiosity.
          </p>
          <div className="flex items-center space-x-6 text-[10px] uppercase tracking-widest font-bold text-brand-muted">
            <span className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>AI Nodes Active</span>
            </span>
            <span className="text-brand-heading">Global Dispatch: 04.22.88</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon: Icon }: { icon: any }) {
  return (
    <a href="#" className="w-10 h-10 rounded-full bg-brand-tan flex items-center justify-center text-brand-green hover:bg-brand-green hover:text-white transition-all border border-brand-muted/30">
      <Icon className="w-4 h-4" />
    </a>
  );
}
