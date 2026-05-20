import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, PenTool, User as UserIcon, LogOut, Menu, X, Sparkles, Map, CreditCard, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

export function Navbar() {
  const { user, profile, signIn, logout } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Destinations', path: '/destinations', icon: Compass },
    { name: 'Trip Planner', path: '/planner', icon: Map },
    { name: 'Pricing', path: '/pricing', icon: CreditCard },
    { name: 'About', path: '/about', icon: Sparkles },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center transform group hover:rotate-12 transition-transform">
                <div className="w-4 h-4 bg-white rotate-45" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight text-brand-heading">
                WanderTales <span className="text-brand-green italic">AI</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-brand-text hover:text-brand-green font-semibold tracking-wide uppercase text-[10px] transition-colors"
              >
                {link.name}
              </Link>
            ))}
            
            <div className="w-px h-6 bg-brand-border" />

            {user ? (
              <div className="flex items-center space-x-6">
                {(profile?.plan === 'free' || !profile?.plan) && (
                  <Link to="/pricing">
                    <button className="flex items-center space-x-2 bg-brand-heading text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-brand-green transition-all shadow-md">
                      <Zap className="w-3 h-3 text-brand-green" />
                      <span>Go Premium</span>
                    </button>
                  </Link>
                )}
                <Link to="/dashboard" className="flex items-center space-x-3 text-brand-text hover:text-brand-green transition-colors">
                  {profile?.photoURL ? (
                    <img src={profile.photoURL} alt="Avatar" className="w-8 h-8 rounded-full border border-brand-border" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-brand-tan flex items-center justify-center">
                      <UserIcon className="w-4 h-4 text-brand-green" />
                    </div>
                  )}
                  <span className="font-bold text-xs uppercase tracking-widest">{profile?.displayName?.split(' ')[0]}</span>
                </Link>
                <button
                  onClick={() => logout()}
                  className="p-2 text-brand-muted hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={signIn}
                  className="px-5 py-2 rounded-full border border-brand-muted text-xs font-bold uppercase tracking-widest text-brand-text hover:bg-brand-tan transition-all"
                >
                  Login
                </button>
                <Button onClick={signIn} size="sm" className="rounded-full shadow-md">
                  Get Started
                </Button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-gray-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <link.icon className="w-5 h-5" />
                    <span>{link.name}</span>
                  </div>
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-100 mt-4">
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-indigo-50 transition-colors"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      className="w-full text-left px-3 py-3 rounded-xl text-base font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Button onClick={signIn} className="w-full rounded-xl">
                    Get Started
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
