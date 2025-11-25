import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle, ArrowRight, Award, UtensilsCrossed } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-amber-100 to-orange-100 pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-8 border border-amber-200">
              <span className="flex h-2 w-2 rounded-full bg-amber-600"></span>
              Now Accepting Reservations
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold italic tracking-wide text-amber-900 mb-6 leading-tight">
              Exquisite French Cuisine & Fine Dining
            </h1>
            
            <p className="text-xl font-light text-amber-700 mb-10 leading-relaxed">
              Experience the art of culinary excellence with our chef-crafted menu, featuring authentic French flavors and premium ingredients.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a 
                href="#reservation" 
                className="bg-amber-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-amber-700 transition-all duration-500 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                Reserve Your Table
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#menu" 
                className="bg-white text-amber-600 border-2 border-amber-600 px-8 py-4 rounded-full font-semibold hover:bg-amber-600 hover:text-white transition-all duration-500 flex items-center justify-center"
              >
                View Menu
              </a>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-amber-700">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-orange-500" />
                <span>Michelin Recommended</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-orange-500" />
                <span>Award-Winning Chef</span>
              </div>
            </div>
          </div>
          
          {/* Image Card */}
          <div className="lg:w-1/2 w-full">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-200 to-orange-200 rounded-2xl transform rotate-2 opacity-70"></div>
              <div className="relative rounded-2xl shadow-2xl w-full aspect-[4/3] border-2 border-amber-100 overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200" 
                  alt="Elegant French Cuisine at Maison Élégante" 
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-amber-100 max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-bold italic tracking-wide text-amber-900">5-Star Dining</p>
                    <p className="text-xs font-light text-amber-700">Guest Satisfaction</p>
                  </div>
                </div>
                <div className="w-full bg-amber-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-600 w-[98%] h-full rounded-full"></div>
                </div>
              </div>

              {/* Secondary Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-amber-600 to-orange-600 text-white p-4 rounded-2xl shadow-xl hidden lg:block">
                <div className="flex flex-col items-center">
                  <UtensilsCrossed className="w-8 h-8 mb-2" />
                  <p className="font-bold italic text-sm">Since 1998</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
