import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function PaymentSuccess() {
  return (
    <div className="pt-32 pb-24 min-h-screen flex items-center justify-center bg-brand-bg relative overflow-hidden">
      <div className="absolute inset-0 natural-dots opacity-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/20 blur-[150px] rounded-full" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-[3rem] p-12 text-center shadow-2xl shadow-brand-muted/20 border border-brand-border relative z-10"
      >
        <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
           <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </div>
        
        <h1 className="text-4xl font-serif font-bold text-brand-heading mb-4">Payment Successful!</h1>
        <p className="text-brand-text opacity-70 mb-10 leading-relaxed">
          Welcome to the WanderTales Elite community. Your account has been upgraded and you now have full access to all premium features.
        </p>

        <div className="space-y-4">
           <Link to="/planner">
             <Button className="w-full rounded-2xl py-6 font-bold uppercase tracking-widest text-sm">
                Start Planning <ArrowRight className="w-4 h-4 ml-2" />
             </Button>
           </Link>
           <Link to="/dashboard">
             <Button variant="ghost" className="w-full text-brand-muted text-xs uppercase tracking-widest font-bold">
                Go to Dashboard
             </Button>
           </Link>
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-[10px] text-brand-muted font-bold uppercase tracking-widest">
           <Sparkles className="w-3 h-3 text-brand-green" />
           <span>Your adventure awaits</span>
        </div>
      </motion.div>
    </div>
  );
}
