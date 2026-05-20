import React, { useEffect, useState } from 'react';
import { BlogCard } from '../components/common/BlogCard';
import { collection, query, orderBy, getDocs, where } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { BlogPost } from '../types';
import { Compass, Search, SlidersHorizontal, Sparkles, Map as MapIcon, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DestinationMap } from '../components/common/DestinationMap';

export function Destinations() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [view, setView] = useState<'grid' | 'map'>('grid');
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Adventure', 'Beaches', 'Mountains', 'Budget Travel', 'Luxury'];

  useEffect(() => {
    async function fetchPosts() {
      try {
        const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        const fetchedPosts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost));
        setPosts(fetchedPosts);
        setFilteredPosts(fetchedPosts);
      } catch (error) {
        console.error("Error fetching destinations:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  useEffect(() => {
    let results = posts;
    if (selectedCategory !== 'All') {
      results = results.filter(p => p.category === selectedCategory);
    }
    if (searchQuery) {
      results = results.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.destination.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredPosts(results);
  }, [selectedCategory, searchQuery, posts]);

  return (
    <main className="pt-32 pb-24 min-h-screen bg-brand-bg relative overflow-hidden">
      <div className="absolute inset-0 natural-dots opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-4">
               <Compass className="w-8 h-8 text-brand-green" />
               <h1 className="text-5xl font-serif font-bold text-brand-heading tracking-tight">Explore the World</h1>
            </div>
            <p className="text-brand-text max-w-2xl text-lg opacity-70 leading-relaxed">
              Immerse yourself in authentic travel stories curated by our community and AI assistants.
            </p>
          </div>

          <div className="flex bg-white p-1 rounded-full border border-brand-border shadow-sm">
            <button 
              onClick={() => setView('grid')}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${view === 'grid' ? 'bg-brand-green text-white shadow-lg shadow-brand-green/20' : 'text-brand-muted hover:text-brand-text'}`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Grid</span>
            </button>
            <button 
              onClick={() => setView('map')}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${view === 'map' ? 'bg-brand-green text-white shadow-lg shadow-brand-green/20' : 'text-brand-muted hover:text-brand-text'}`}
            >
              <MapIcon className="w-4 h-4" />
              <span>Map</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-brand-border mb-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
           <div className="flex-grow max-w-md relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted" />
              <input 
                type="text" 
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-brand-tan border border-brand-muted/30 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-green transition-all font-sans"
              />
           </div>
           
           <div className="flex items-center space-x-4 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              <div className="flex items-center space-x-2 mr-4">
                 <SlidersHorizontal className="w-4 h-4 text-brand-muted" />
                 <span className="text-[10px] font-bold text-brand-muted uppercase tracking-[0.2em]">Filters</span>
              </div>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                    selectedCategory === cat 
                      ? 'bg-brand-green text-white shadow-lg shadow-brand-green/20' 
                      : 'bg-brand-tan text-brand-green hover:bg-brand-muted/20 border border-brand-muted/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
           </div>
        </div>

        {view === 'grid' ? (
          <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
             <AnimatePresence mode="popLayout">
                {loading ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="h-[400px] bg-white border border-brand-border rounded-[2.5rem] animate-pulse" />
                  ))
                ) : filteredPosts.length > 0 ? (
                  filteredPosts.map((post, idx) => (
                    <BlogCard key={post.id} post={post} index={idx} />
                  ))
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="col-span-full py-32 text-center bg-white rounded-[4rem] border border-dashed border-brand-muted/30"
                  >
                     <Sparkles className="w-16 h-16 mx-auto mb-6 text-brand-tan" />
                     <h3 className="text-3xl font-serif font-bold text-brand-heading mb-4">No adventures found</h3>
                     <p className="text-brand-text opacity-70 max-w-sm mx-auto">Try adjusting your filters or search keywords to find your next story.</p>
                  </motion.div>
                )}
             </AnimatePresence>
          </section>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <DestinationMap 
              points={filteredPosts
                .filter(p => p.lat && p.lng)
                .map(p => ({
                  lat: p.lat!,
                  lng: p.lng!,
                  name: p.destination,
                  description: p.title
                }))
              }
              center={filteredPosts.length > 0 && filteredPosts[0].lat && filteredPosts[0].lng ? [filteredPosts[0].lat, filteredPosts[0].lng] : [20, 0]}
              zoom={3}
            />
          </motion.div>
        )}
      </div>
    </main>
  );
}
