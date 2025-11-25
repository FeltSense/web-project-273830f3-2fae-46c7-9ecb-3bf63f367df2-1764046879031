'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      id: 1,
      quote: "Maison Élégante has become our favorite culinary escape. The coq au vin is pure perfection, and the ambiance transports you straight to Paris. Every visit feels like a celebration.",
      name: "Sophie Laurent",
      role: "Food Critic, Le Gourmet Magazine",
      avatar: "https://i.pravatar.cc/150?img=5",
      rating: 5
    },
    {
      id: 2,
      quote: "The attention to detail in every dish is extraordinary. From the delicate pastries to the exquisite wine pairings, this is French cuisine at its finest. An absolute gem!",
      name: "Antoine Rousseau",
      role: "Executive Chef & Restaurateur",
      avatar: "https://i.pravatar.cc/150?img=13",
      rating: 5
    },
    {
      id: 3,
      quote: "I've dined at bistros across France, and Maison Élégante captures that authentic warmth and sophistication beautifully. The crème brûlée alone is worth the visit!",
      name: "Isabella Martinez",
      role: "Travel & Lifestyle Blogger",
      avatar: "https://i.pravatar.cc/150?img=9",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-gradient-to-r from-amber-100 to-orange-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold italic tracking-wide text-amber-900 mb-4">
            Beloved by Connoisseurs
          </h2>
          <p className="text-xl font-light text-amber-700 max-w-2xl mx-auto">
            Discover why our guests return time and time again
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Navigation Buttons */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 bg-amber-600 hover:bg-amber-700 p-3 rounded-full shadow-lg transition-all duration-500 text-white"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 bg-amber-600 hover:bg-amber-700 p-3 rounded-full shadow-lg transition-all duration-500 text-white"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Carousel with Split Card Design */}
          <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-amber-100 overflow-hidden hover:shadow-2xl transition-all duration-500">
            <div className="grid md:grid-cols-[280px_1fr] gap-0">
              {/* Left Side - Avatar Section */}
              <div className="bg-gradient-to-br from-amber-900 via-orange-800 to-red-900 p-8 flex flex-col items-center justify-center text-center">
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl mb-6 transition-all duration-500 hover:scale-110">
                  <Image 
                    src={testimonials[activeIndex].avatar} 
                    alt={testimonials[activeIndex].name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-white">
                  <div className="font-bold italic text-xl mb-2">{testimonials[activeIndex].name}</div>
                  <div className="font-light text-sm text-amber-200">{testimonials[activeIndex].role}</div>
                </div>
                <div className="flex gap-1 justify-center mt-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-7 h-7 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>

              {/* Right Side - Quote Section */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <Quote className="w-16 h-16 text-amber-200 mb-6" />
                
                <blockquote className="text-xl md:text-2xl text-amber-900 font-light italic leading-relaxed mb-6">
                  "{testimonials[activeIndex].quote}"
                </blockquote>

                <div className="flex items-center gap-2 text-amber-700 font-light">
                  <div className="w-12 h-px bg-amber-300"></div>
                  <span className="text-sm">Verified Guest</span>
                </div>
              </div>
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-3 rounded-full transition-all duration-500 ${
                  index === activeIndex 
                    ? 'bg-amber-600 w-12' 
                    : 'bg-amber-300 w-3 hover:bg-amber-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Additional Testimonial Preview Cards Below */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                onClick={() => setActiveIndex(index)}
                className={`bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border p-6 text-left transition-all duration-500 hover:shadow-2xl hover:scale-105 ${
                  index === activeIndex 
                    ? 'border-amber-600 ring-2 ring-amber-300' 
                    : 'border-amber-100 hover:border-amber-300'
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-amber-300 shadow-lg">
                    <Image 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-amber-900">{testimonial.name}</div>
                    <div className="flex gap-1 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm font-light text-amber-700 line-clamp-3 italic">
                  "{testimonial.quote}"
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;