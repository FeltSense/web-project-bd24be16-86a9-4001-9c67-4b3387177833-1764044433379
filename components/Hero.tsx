import React from 'react';
import Link from 'next/link';
import { ArrowRight, Flame, Timer, Trophy } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-black overflow-hidden">
      <div className="absolute inset-0 bg-neutral-900/20"></div>
      
      {/* Diagonal Background Shape */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black via-black/90 to-transparent lg:w-2/3"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row min-h-screen items-center">
          {/* Content Side */}
          <div className="w-full lg:w-1/2 pt-32 pb-12 lg:py-0">
            <div className="inline-flex items-center gap-2 text-orange-600 font-bold uppercase tracking-wider mb-6 animate-pulse">
              <Flame className="w-5 h-5" />
              <span>Transform Your Body</span>
            </div>
            
            <h1 className="text-6xl sm:text-8xl font-black text-white italic leading-none mb-8 tracking-tighter">
              UNLEASH YOUR INNER STRENGTH
            </h1>
            
            <p className="text-xl text-neutral-400 mb-10 max-w-lg border-l-4 border-orange-600 pl-6">
              Elite training programs designed to push your limits and achieve extraordinary results with expert coaching.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link 
                href="#join" 
                className="bg-orange-600 text-white px-10 py-5 font-bold uppercase tracking-wide hover:bg-orange-700 transition-colors clip-path-slant flex items-center justify-center gap-2"
                style={{ clipPath: 'polygon(0 0, 100% 0, 95% 100%, 0% 100%)' }}
              >
                Start Free Trial
              </Link>
              <Link 
                href="#plans" 
                className="border-2 border-white text-white px-10 py-5 font-bold uppercase tracking-wide hover:bg-white hover:text-black transition-colors flex items-center justify-center"
              >
                View Plans
              </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-8 max-w-md">
              <div>
                <h3 className="text-3xl font-bold text-white">50+</h3>
                <p className="text-xs text-neutral-500 uppercase">Expert Trainers</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white">24/7</h3>
                <p className="text-xs text-neutral-500 uppercase">Gym Access</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white">5000+</h3>
                <p className="text-xs text-neutral-500 uppercase">Members</p>
              </div>
            </div>
          </div>

          {/* Image Side (Background on mobile, Right side on desktop) */}
          <div className="absolute top-0 right-0 w-full h-full lg:w-1/2 z-[-1]">
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200" 
              alt="FitForce Gym Training"
              className="w-full h-full object-cover object-center opacity-50 lg:opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent lg:hidden"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
