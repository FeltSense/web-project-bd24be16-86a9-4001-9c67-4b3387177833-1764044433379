"use client";

import React from 'react';
import { Check, Zap, Crown, Shield, Dumbbell, Users, Calendar, Trophy } from 'lucide-react';

const Pricing = () => {
  const features = [
    { icon: Dumbbell, text: 'Unlimited Gym Access 24/7' },
    { icon: Users, text: 'Personal Training Sessions' },
    { icon: Calendar, text: 'Group Fitness Classes' },
    { icon: Shield, text: 'Locker & Shower Facilities' },
    { icon: Trophy, text: 'Nutrition Guidance' },
    { icon: Zap, text: 'State-of-the-Art Equipment' }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full mb-4">
            <Crown className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-blue-600">BEST VALUE</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Transform Your Body Today
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            One simple price. Everything you need to reach your fitness goals.
          </p>
        </div>
        
        {/* Main Pricing Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-blue-600 relative">
            {/* Decorative Corner Badge */}
            <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden">
              <div className="absolute top-6 right-[-30px] bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs font-bold px-12 py-1 rotate-45 shadow-lg">
                POPULAR
              </div>
            </div>

            {/* Top Banner */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center py-4 font-semibold">
              🎉 Limited Time: First Month Only $29 (Regular $79/month)
            </div>
            
            {/* Content Grid */}
            <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
              {/* Left: Price & CTA */}
              <div className="flex flex-col justify-center">
                <div className="text-center md:text-left mb-8">
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">
                    FitForce Elite Membership
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Full access to everything FitForce has to offer
                  </p>
                  
                  {/* Price Display */}
                  <div className="mb-8">
                    <div className="flex items-baseline justify-center md:justify-start gap-2 mb-2">
                      <span className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                        $29
                      </span>
                    </div>
                    <p className="text-gray-500 text-sm">
                      First month only • Then $79/month • Cancel anytime
                    </p>
                  </div>
                  
                  {/* CTA Button */}
                  <button
                    onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold px-8 py-5 rounded-xl transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl text-lg mb-4"
                  >
                    Start Your Transformation - $29
                  </button>
                  
                  <p className="text-center md:text-left text-sm text-gray-500">
                    🔒 Secure payment via Stripe • No hidden fees
                  </p>
                </div>
              </div>

              {/* Right: Features */}
              <div className="flex flex-col justify-center">
                <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Zap className="w-6 h-6 text-blue-600" />
                  Everything Included:
                </h4>
                <div className="space-y-4">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div key={index} className="flex items-center gap-4 group">
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                          <Icon className="w-6 h-6 text-blue-600" />
                        </div>
                        <span className="text-gray-700 font-medium">{feature.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Trust Bar */}
            <div className="bg-gray-50 px-8 py-6 border-t border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                    <Check className="w-6 h-6 text-blue-600" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">No Commitment</p>
                  <p className="text-xs text-gray-600">Cancel anytime</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">1,500+ Members</p>
                  <p className="text-xs text-gray-600">Join our community</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-blue-600" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">Results Guaranteed</p>
                  <p className="text-xs text-gray-600">Or your money back</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="font-bold text-gray-900 mb-2">What happens after the first month?</h4>
              <p className="text-gray-600">Your membership continues at $79/month. Cancel anytime before renewal with no penalties.</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="font-bold text-gray-900 mb-2">Is there a contract?</h4>
              <p className="text-gray-600">No! This is a month-to-month membership with no long-term commitment required.</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="font-bold text-gray-900 mb-2">What's included in personal training?</h4>
              <p className="text-gray-600">You get 2 complimentary personal training sessions per month, plus discounted rates for additional sessions.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
