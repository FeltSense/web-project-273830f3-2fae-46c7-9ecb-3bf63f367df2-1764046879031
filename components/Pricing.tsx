"use client";

import React from 'react';
import { Check, Crown, Star, Shield, Sparkles, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const features = [
    { icon: Crown, text: 'Elegant French bistro design' },
    { icon: Sparkles, text: 'Fully responsive & mobile-optimized' },
    { icon: Shield, text: 'Professional hosting & security' },
    { icon: Star, text: 'SEO optimized for local search' },
    { icon: Check, text: 'Contact form integration' },
    { icon: Check, text: 'Google Maps integration' },
    { icon: Check, text: 'Social media links' },
    { icon: Check, text: 'Fast loading performance' }
  ];

  const handleCheckout = () => {
    window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00';
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-cream-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 px-4 py-2 rounded-full mb-6 border border-amber-200">
            <Star className="w-4 h-4 fill-amber-600 text-amber-600" />
            <span className="font-bold text-sm tracking-wide">SPECIAL LAUNCH OFFER</span>
            <Star className="w-4 h-4 fill-amber-600 text-amber-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold italic tracking-wide text-amber-900 mb-4">
            Your Elegant Website
          </h2>
          <p className="text-xl text-amber-700 max-w-2xl mx-auto font-light">
            A sophisticated online presence for your French bistro
          </p>
        </div>
        
        {/* Pricing Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-amber-100 hover:shadow-2xl hover:border-amber-300 transition-all duration-500">
            {/* Badge */}
            <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white text-center py-4">
              <div className="flex items-center justify-center gap-2">
                <Crown className="w-5 h-5" />
                <span className="font-bold text-lg tracking-wide">COMPLETE WEBSITE PACKAGE</span>
                <Crown className="w-5 h-5" />
              </div>
            </div>
            
            {/* Content */}
            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Left: Price */}
                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-bold italic tracking-wide text-amber-900 mb-4">
                    Maison Élégante Website
                  </h3>
                  <p className="text-amber-700 mb-6 font-light">
                    Everything you need to establish your online presence
                  </p>
                  
                  <div className="mb-8">
                    <div className="flex items-baseline justify-center md:justify-start gap-2 mb-2">
                      <span className="text-6xl md:text-8xl font-bold bg-gradient-to-br from-amber-900 via-orange-700 to-amber-600 bg-clip-text text-transparent">
                        $29
                      </span>
                    </div>
                    <p className="text-amber-700 font-light">One-time payment • No hidden fees</p>
                  </div>
                  
                  {/* CTA Button */}
                  <button
                    onClick={handleCheckout}
                    className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-full transition-all duration-500 transform hover:scale-105 shadow-lg"
                  >
                    Get Your Website - $29
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  
                  <p className="text-center md:text-left text-sm text-amber-700 mt-4 font-light">
                    🔒 Secure payment via Stripe • Instant access
                  </p>
                </div>
                
                {/* Right: Features */}
                <div className="space-y-4">
                  <h4 className="text-lg font-bold italic tracking-wide text-amber-900 mb-6">
                    What's Included:
                  </h4>
                  {features.map((feature, index) => {
                    const IconComponent = feature.icon;
                    return (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center flex-shrink-0 border border-amber-200">
                          <IconComponent className="w-4 h-4 text-amber-600" />
                        </div>
                        <span className="text-amber-900 pt-1 font-light">{feature.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              {/* Bottom Trust Badges */}
              <div className="mt-12 pt-8 border-t border-amber-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Shield className="w-8 h-8 text-amber-600" />
                    <p className="text-sm font-bold text-amber-900">Secure Payment</p>
                    <p className="text-xs text-amber-700 font-light">Protected by Stripe</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Sparkles className="w-8 h-8 text-amber-600" />
                    <p className="text-sm font-bold text-amber-900">Instant Delivery</p>
                    <p className="text-xs text-amber-700 font-light">Access immediately</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Crown className="w-8 h-8 text-amber-600" />
                    <p className="text-sm font-bold text-amber-900">Premium Design</p>
                    <p className="text-xs text-amber-700 font-light">French bistro elegance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Additional Info */}
          <div className="text-center mt-8">
            <p className="text-amber-700 font-light text-sm">
              ✨ Perfect for restaurants, bistros, and culinary establishments seeking an elegant online presence
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
