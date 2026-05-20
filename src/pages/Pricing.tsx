import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, Zap, Globe, Shield, CreditCard, Apple, Store } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PRICING_PLANS } from '../constants/pricing';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'month' | 'year'>('month');
  const { user, signIn, getToken } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribeStripe = async (planId: string, priceId?: string) => {
    if (!user) {
      signIn();
      return;
    }

    if (!priceId) return;

    try {
      setLoading(planId);
      const token = await getToken();
      const response = await fetch('/api/payments/create-stripe-session', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          priceId,
        })
      });

      const { sessionId, error } = await response.json();
      if (error) throw new Error(error);

      const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '');
      if (stripe) {
        await (stripe as any).redirectToCheckout({ sessionId });
      }
    } catch (err) {
      console.error('Stripe error:', err);
      alert('Payment failed. Please check console for details.');
    } finally {
      setLoading(null);
    }
  };

  const handleSubscribeRazorpay = async (planId: string, amount: number) => {
    if (!user) {
      signIn();
      return;
    }

    try {
      setLoading(planId);
      const token = await getToken();
      const response = await fetch('/api/payments/create-razorpay-order', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ amount })
      });

      const order = await response.json();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "WanderTales AI",
        description: `Subscription for ${planId}`,
        order_id: order.id,
        handler: async (response: any) => {
          const verifyToken = await getToken();
          const verifyRes = await fetch('/api/payments/verify-razorpay', {
            method: 'POST',
            headers: { 
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${verifyToken}`
            },
            body: JSON.stringify({
              ...response,
              planLevel: planId
            })
          });
          const verifyData = await verifyRes.json();
          if (verifyData.status === 'success') {
            navigate('/payment-success');
          } else {
            alert('Payment verification failed');
          }
        },
        prefill: {
          name: user.displayName,
          email: user.email,
        },
        theme: { color: "#8ba888" }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error('Razorpay error:', err);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-bg relative overflow-hidden">
      <div className="absolute inset-0 natural-dots opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="px-4 py-2 bg-brand-tan border border-brand-muted/30 rounded-full text-brand-green text-[10px] font-bold uppercase tracking-widest mb-6 inline-block">
              Premium Access
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-heading mb-6">
               Choose Your <span className="text-brand-green italic">Journey.</span>
            </h1>
            <p className="text-lg text-brand-text max-w-2xl mx-auto opacity-70 mb-10">
              Unlock unlimited AI trip generations, exclusive hidden gems, and priority support to craft the ultimate travel stories.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4">
              <span className={`text-sm font-bold ${billingCycle === 'month' ? 'text-brand-heading' : 'text-brand-muted'}`}>Monthly</span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'month' ? 'year' : 'month')}
                className="w-14 h-7 bg-brand-tan rounded-full border border-brand-border relative p-1 transition-colors hover:border-brand-green"
              >
                <div className={`w-5 h-5 bg-brand-green rounded-full transition-transform duration-300 ${billingCycle === 'year' ? 'translate-x-7' : 'translate-x-0'}`} />
              </button>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-bold ${billingCycle === 'year' ? 'text-brand-heading' : 'text-brand-muted'}`}>Yearly</span>
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 text-[10px] font-bold rounded-full uppercase tracking-widest">Save 20%</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative p-10 rounded-[3rem] bg-white/40 backdrop-blur-xl border border-brand-border shadow-sm flex flex-col group hover:shadow-2xl hover:shadow-brand-muted/20 transition-all ${plan.level === 'pro' ? 'md:scale-105 border-brand-green z-20' : ''}`}
            >
              {plan.level === 'pro' && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-green text-white px-6 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                   <h3 className="text-2xl font-serif font-bold text-brand-heading">{plan.name}</h3>
                   {plan.level !== 'free' && <Sparkles className="w-6 h-6 text-brand-green" />}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-serif font-bold text-brand-heading">
                    ${billingCycle === 'year' ? Math.round(plan.price * 0.8) : plan.price}
                  </span>
                  <span className="text-brand-muted font-bold text-sm">/ {billingCycle}</span>
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-start gap-3">
                    <div className="mt-1 p-0.5 bg-brand-tan rounded-full">
                       <Check className="w-3.5 h-3.5 text-brand-green" />
                    </div>
                    <span className="text-sm text-brand-text opacity-80 leading-snug">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <Button
                  onClick={() => plan.level === 'free' ? navigate('/planner') : handleSubscribeStripe(plan.id, plan.stripePriceId)}
                  isLoading={loading === plan.id}
                  variant={plan.level === 'pro' ? 'primary' : 'outline'}
                  size="lg"
                  className="w-full rounded-2xl py-6 text-sm font-bold uppercase tracking-widest"
                >
                  {plan.level === 'free' ? 'Get Started' : 'Subscribe with Stripe'}
                </Button>
                
                {plan.level !== 'free' && (
                  <Button
                    onClick={() => handleSubscribeRazorpay(plan.id, plan.price * 80)} // Approx INR conversion
                    variant="ghost"
                    size="sm"
                    className="w-full text-[10px] uppercase font-bold tracking-widest text-brand-muted hover:text-brand-green"
                  >
                    Pay with Razorpay (India & UPI)
                  </Button>
                )}
              </div>

              <div className="mt-8 flex items-center justify-center gap-4 text-brand-muted opacity-40">
                 <CreditCard className="w-4 h-4" />
                 <Apple className="w-4 h-4" />
                 <Globe className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Preview */}
        <div className="mt-32 max-w-3xl mx-auto">
           <div className="text-center mb-12">
             <h2 className="text-3xl font-serif font-bold text-brand-heading">Subscription Benefits</h2>
           </div>
           <div className="grid sm:grid-cols-2 gap-8">
              <div className="p-8 bg-white/30 border border-brand-border rounded-[2rem]">
                 <Zap className="w-8 h-8 text-brand-green mb-4" />
                 <h4 className="font-bold text-brand-heading mb-2">Priority Generation</h4>
                 <p className="text-xs text-brand-text opacity-70">Subscribers get faster AI processing times during peak travel seasons.</p>
              </div>
              <div className="p-8 bg-white/30 border border-brand-border rounded-[2rem]">
                 <Shield className="w-8 h-8 text-brand-green mb-4" />
                 <h4 className="font-bold text-brand-heading mb-2">Secure Payments</h4>
                 <p className="text-xs text-brand-text opacity-70">PCI-compliant secure transactions with end-to-end encryption.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
