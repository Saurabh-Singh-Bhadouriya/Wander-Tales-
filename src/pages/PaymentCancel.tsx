import React from 'react';
import { motion } from 'motion/react';
import { XCircle, ArrowLeft, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function PaymentCancel() {
  return (
    <div className="pt-32 pb-24 min-h-screen flex items-center justify-center bg-brand-bg relative overflow-hidden">
      <div className="absolute inset-0 natural-dots opacity-10 pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-[3rem] p-12 text-center shadow-2xl shadow-brand-muted/20 border border-brand-border relative z-10"
      >
        <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
           <XCircle className="w-10 h-10 text-red-500" />
        </div>
        
        <h1 className="text-4xl font-serif font-bold text-brand-heading mb-4">Payment Cancelled</h1>
        <p className="text-brand-text opacity-70 mb-10 leading-relaxed">
          No worries! Your account remains on the free plan. You can try upgrading again whenever you're ready to unlock premium features.
        </p>

        <div className="space-y-4">
           <Link to="/pricing">
             <Button className="w-full rounded-2xl py-6 font-bold uppercase tracking-widest text-sm">
                Return to Pricing <ArrowLeft className="w-4 h-4 ml-2" />
             </Button>
           </Link>
           <button className="flex items-center justify-center gap-2 w-full text-brand-muted text-xs uppercase tracking-widest font-bold py-4">
              <HelpCircle className="w-4 h-4" />
              <span>Need help? Contact support</span>
           </button>
        </div>
      </motion.div>
    </div>
  );
}
