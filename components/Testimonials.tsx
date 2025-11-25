'use client'

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      id: 1,
      quote: "FitForce completely transformed my life. I've lost 35 pounds and gained incredible strength. The trainers push you to your limits while keeping you safe. This gym is more than a workout space—it's a family.",
      name: "Marcus Thompson",
      role: "Lost 35 lbs in 4 months",
      avatar: "https://i.pravatar.cc/150?img=12",
      rating: 5
    },
    {
      id: 2,
      quote: "After trying countless gyms, FitForce is the only one that kept me motivated. The energy here is unmatched, and the results speak for themselves. I'm in the best shape of my life at 42!",
      name: "Jessica Martinez",
      role: "Marathon Runner & Member Since 2022",
      avatar: "https://i.pravatar.cc/150?img=47",
      rating: 5
    },
    {
      id: 3,
      quote: "The trainers at FitForce know exactly how to challenge you without overwhelming you. I went from struggling with basic workouts to deadlifting 300 pounds. This place builds champions.",
      name: "David Chen",
      role: "Gained 20 lbs Muscle Mass",
      avatar: "https://i.pravatar.cc/150?img=33",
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
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Real Transformations, Real Results
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from members who crushed their fitness goals at FitForce
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Navigation Buttons */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-all text-gray-700"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-all text-gray-700"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Carousel - Vertical Flow Layout */}
          <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="min-h-[500px] flex flex-col items-center">
              {/* Large Avatar at Top */}
              <div className="w-full bg-gradient-to-b from-orange-50 to-white pt-12 pb-8 px-8">
                <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full overflow-hidden border-4 border-white shadow-2xl">
                  <Image 
                    src={testimonials[activeIndex].avatar} 
                    alt={testimonials[activeIndex].name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Content Below */}
              <div className="px-8 md:px-12 pb-12 text-center -mt-4">
                {/* Big Stars */}
                <div className="flex gap-2 justify-center mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-8 h-8 md:w-10 md:h-10 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Quote Icon */}
                <Quote className="w-16 h-16 text-orange-100 mx-auto mb-6" />

                {/* Testimonial Quote */}
                <blockquote className="text-lg md:text-2xl text-gray-700 italic mb-8 leading-relaxed max-w-3xl">
                  "{testimonials[activeIndex].quote}"
                </blockquote>

                {/* Name and Role */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="font-bold text-gray-900 text-xl md:text-2xl mb-1">
                    {testimonials[activeIndex].name}
                  </div>
                  <div className="text-orange-600 font-semibold text-base md:text-lg">
                    {testimonials[activeIndex].role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-3 rounded-full transition-all ${index === activeIndex ? 'bg-orange-600 w-12' : 'bg-gray-300 hover:bg-gray-400 w-3'}`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">500+</div>
            <div className="text-gray-600 font-medium">Success Stories</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">4.9★</div>
            <div className="text-gray-600 font-medium">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">95%</div>
            <div className="text-gray-600 font-medium">Member Retention</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;