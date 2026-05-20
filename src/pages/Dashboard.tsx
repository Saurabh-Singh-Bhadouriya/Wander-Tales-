import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { User, Shield, CreditCard, Clock, CheckCircle2, Download, ExternalLink, Zap, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export function Dashboard() {
  const { profile, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'subscription' | 'history'>('profile');

  // Mock payment history
  const history = [
    { id: 'inv_1', date: '2026-05-10', amount: '$29.00', status: 'Paid', plan: 'Elite' },
    { id: 'inv_2', date: '2026-04-10', amount: '$29.00', status: 'Paid', plan: 'Elite' },
  ];

  if (!profile) return null;

  return (
    <main className="pt-32 pb-24 min-h-screen bg-brand-bg relative overflow-hidden">
      <div className="absolute inset-0 natural-dots opacity-10 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full md:w-64 space-y-2">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'profile' ? 'bg-brand-heading text-white shadow-lg' : 'text-brand-text hover:bg-brand-tan'}`}
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </button>
            <button
              onClick={() => setActiveTab('subscription')}
              className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'subscription' ? 'bg-brand-heading text-white shadow-lg' : 'text-brand-text hover:bg-brand-tan'}`}
            >
              <Shield className="w-4 h-4" />
              <span>Subscription</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-brand-heading text-white shadow-lg' : 'text-brand-text hover:bg-brand-tan'}`}
            >
              <CreditCard className="w-4 h-4" />
              <span>History</span>
            </button>
            <div className="pt-8 border-t border-brand-border mt-8">
               <button onClick={() => logout()} className="w-full text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-red-500 hover:bg-red-50 rounded-2xl transition-all">
                  Sign Out
               </button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-grow">
            <AnimatePresence mode="wait">
              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] p-10 border border-brand-border shadow-sm"
                >
                  <div className="flex items-center gap-6 mb-10 pb-10 border-b border-brand-border">
                    <img src={profile.photoURL || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'} alt="" className="w-24 h-24 rounded-3xl border-4 border-brand-tan object-cover" />
                    <div>
                      <h2 className="text-3xl font-serif font-bold text-brand-heading">{profile.displayName}</h2>
                      <p className="text-brand-muted font-bold text-xs uppercase tracking-widest mt-1">{profile.email}</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-8">
                     <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Account Tier</label>
                        <div className="flex items-center gap-2">
                           <span className="text-sm font-bold text-brand-text capitalize">{profile.plan || 'Free'}</span>
                           {profile.plan !== 'free' && <Sparkles className="w-4 h-4 text-brand-green" />}
                        </div>
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Member Since</label>
                        <p className="text-sm font-bold text-brand-text">October 2025</p>
                     </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'subscription' && (
                <motion.div
                  key="subscription"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Current Plan Card */}
                  <div className={`p-10 rounded-[2.5rem] border ${profile.plan === 'elite' ? 'bg-brand-heading text-white border-brand-heading' : 'bg-white border-brand-border text-brand-heading'} relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 p-10 opacity-10">
                       <Shield className="w-32 h-32" />
                    </div>
                    <div className="relative z-10">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2 opacity-70">Active Plan</p>
                      <h3 className="text-4xl font-serif font-bold mb-6 capitalize">{profile.plan || 'Free Traveler'}</h3>
                      
                      <div className="flex flex-wrap gap-4 mb-8">
                         {['Unlimited AI', 'Priority Support', 'Exclusive Content'].map(f => (
                           <div key={f} className="flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full border border-white/20">
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-green" />
                              <span className="text-[10px] font-bold uppercase tracking-widest">{f}</span>
                           </div>
                         ))}
                      </div>

                      <div className="flex items-center gap-4">
                        {profile.plan === 'free' ? (
                          <Link to="/pricing">
                            <Button className="rounded-full px-8">Upgrade Now</Button>
                          </Link>
                        ) : (
                          <Button variant="outline" className="rounded-full px-8 bg-transparent text-white border-white/30 hover:bg-white/10">Manage Subscription</Button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Billing Card */}
                  <div className="bg-white rounded-[2.5rem] p-10 border border-brand-border">
                     <h4 className="text-lg font-serif font-bold text-brand-heading mb-6">Billing Method</h4>
                     <div className="flex items-center justify-between p-6 bg-brand-tan rounded-2xl border border-brand-muted/20">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-8 bg-brand-heading rounded flex items-center justify-center">
                              <CreditCard className="w-6 h-6 text-white" />
                           </div>
                           <div>
                              <p className="text-sm font-bold text-brand-heading">•••• •••• •••• 4242</p>
                              <p className="text-[10px] text-brand-muted uppercase tracking-widest">Expires 12/28</p>
                           </div>
                        </div>
                        <Button variant="ghost" className="text-brand-green text-xs font-bold uppercase tracking-widest font-sans">Edit</Button>
                     </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'history' && (
                <motion.div
                  key="history"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-[2.5rem] p-10 border border-brand-border shadow-sm"
                >
                  <h4 className="text-xl font-serif font-bold text-brand-heading mb-8">Billing History</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-brand-border">
                          <th className="text-left py-4 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Order ID</th>
                          <th className="text-left py-4 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Plan</th>
                          <th className="text-left py-4 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Date</th>
                          <th className="text-left py-4 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Amount</th>
                          <th className="text-right py-4 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-brand-border">
                        {history.map(item => (
                          <tr key={item.id} className="group">
                            <td className="py-6 text-sm font-bold text-brand-text">#{item.id}</td>
                            <td className="py-6">
                               <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-brand-tan text-brand-green rounded-full">{item.plan}</span>
                            </td>
                            <td className="py-6 text-sm text-brand-muted font-sans font-medium">{item.date}</td>
                            <td className="py-6 text-sm font-bold text-brand-heading">{item.amount}</td>
                            <td className="py-6 text-right">
                               <button className="p-2 text-brand-muted hover:text-brand-green transition-colors">
                                  <Download className="w-4 h-4" />
                               </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
