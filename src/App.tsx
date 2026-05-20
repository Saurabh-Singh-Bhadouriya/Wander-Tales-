import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Home } from './pages/Home';
import { Footer } from './components/layout/Footer';
import { ChatBot } from './components/ai/ChatBot';

import { Planner } from './pages/Planner';

import { Dashboard } from './pages/Dashboard';

import { BlogDetails } from './pages/BlogDetails';

import { Destinations } from './pages/Destinations';

import { About } from './pages/About';
import { Pricing } from './pages/Pricing';
import { PaymentSuccess } from './pages/PaymentSuccess';
import { PaymentCancel } from './pages/PaymentCancel';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/payment-cancel" element={<PaymentCancel />} />
            <Route path="/about" element={<About />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/blog/:id" element={<BlogDetails />} />
          </Routes>
          <ChatBot />
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}
