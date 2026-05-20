import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MapPin, Calendar, Clock, Send, Loader2, CheckCircle2, ChevronRight, Compass } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Itinerary } from '../types';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import ReactMarkdown from 'react-markdown';

export function Planner() {
  const { user, profile, getToken, signIn } = useAuth();
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState('3');
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination) return;

    if (!user) {
      signIn();
      return;
    }

    setLoading(true);
    try {
      const token = await getToken();
      const response = await fetch('/api/ai/generate-itinerary', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ destination, days }),
      });

      const data = await response.json();
      if (response.status === 403) {
        alert(data.error);
        return;
      }
      if (data.error) throw new Error(data.error);

      const newItinerary: Omit<Itinerary, 'id'> = {
        userId: user.uid,
        destination: data.destination,
        duration: data.duration,
        activities: data.activities,
        createdAt: Date.now(),
      };

      const docRef = await addDoc(collection(db, 'itineraries'), newItinerary);
      setItinerary({ id: docRef.id, ...newItinerary });
    } catch (error) {
      console.error("Error generating itinerary:", error);
      alert("Failed to generate itinerary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-bg relative overflow-hidden">
      <div className="absolute inset-0 natural-dots opacity-10 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-2 bg-brand-tan border border-brand-muted/30 rounded-full text-brand-green text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            AI Trip Planner
          </div>
          <h1 className="text-5xl font-serif font-bold text-brand-heading mb-6 tracking-tight">Where to <span className="text-brand-green italic">Next?</span></h1>
          <p className="text-brand-text opacity-70 max-w-xl mx-auto text-lg leading-relaxed">Tell us your dream destination, and our AI will draft a curated itinerary tailored just for the modern traveler.</p>
        </div>

        <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-brand-border mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <MapPin className="w-24 h-24 text-brand-green" />
          </div>
          <form onSubmit={handleGenerate} className="grid md:grid-cols-3 gap-8 items-end relative z-10">
            <div className="md:col-span-1">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-3 ml-2">Destination</label>
              <div className="relative">
                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted" />
                <input
                  type="text"
                  placeholder="e.g. Kyoto, Japan"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full pl-16 pr-6 py-4 bg-brand-tan border border-brand-muted/30 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-green transition-all font-sans"
                  required
                />
              </div>
            </div>
            <div className="md:col-span-1">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-3 ml-2">Duration (Days)</label>
              <div className="relative">
                <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted" />
                <select
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="w-full pl-16 pr-6 py-4 bg-brand-tan border border-brand-muted/30 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-green transition-all appearance-none font-sans font-bold text-brand-heading"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map(d => (
                    <option key={d} value={d}>{d} Day{d > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <Button type="submit" isLoading={loading} className="w-full rounded-2xl py-6 font-bold uppercase tracking-widest text-sm shadow-xl" disabled={false}>
                {user ? 'Craft Itinerary' : 'Login to Plan'}
              </Button>
            </div>
          </form>
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <div className="mb-6 relative h-1 bg-gray-100 rounded-full max-w-xs mx-auto overflow-hidden">
                <motion.div 
                  className="absolute inset-0 bg-indigo-600"
                  animate={{ left: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Curating hidden gems...</h3>
              <p className="text-gray-500">Our AI is drafting the perfect itinerary for you.</p>
            </motion.div>
          ) : itinerary ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-gray-900">{itinerary.destination} Itinerary</h2>
                <span className="px-4 py-1.5 bg-indigo-600 text-white rounded-full text-sm font-bold">
                  {itinerary.activities.length} Days
                </span>
              </div>

              <div className="space-y-4">
                {itinerary.activities.map((day, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="group"
                  >
                    <div className="bg-white rounded-[2rem] p-8 shadow-md border border-gray-100 hover:shadow-lg transition-all">
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-lg">
                            {day.day}
                          </div>
                          <h4 className="text-xl font-bold text-gray-900">{day.title}</h4>
                        </div>
                        <CheckCircle2 className="w-6 h-6 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="prose prose-sm prose-indigo max-w-none text-gray-600 leading-relaxed font-sans">
                        <div className="markdown-body">
                          <ReactMarkdown>{day.description}</ReactMarkdown>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="pt-8 text-center">
                 <Button variant="outline" className="rounded-full" onClick={() => window.print()}>
                   Save PDF
                 </Button>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-20 opacity-40">
               <Compass className="w-16 h-16 mx-auto mb-4 text-gray-300" />
               <p className="text-gray-500 font-medium">No itinerary planned yet.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
