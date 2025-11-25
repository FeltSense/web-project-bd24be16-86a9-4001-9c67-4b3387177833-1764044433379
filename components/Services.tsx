import React from 'react';
import Image from 'next/image';
import { Calendar, Users, Award, TrendingUp } from 'lucide-react';

const Services = () => {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Transform Your Fitness Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to achieve your goals at FitForce Gym
          </p>
        </div>
        
        {/* Bento Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Featured Card 1 - Large with Image */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <div className="relative h-64">
              <Image 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
                alt="FitForce Gym Classes"
                fill
                className="object-cover"
              />
              <div className="absolute top-6 left-6 bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold">
                Live Schedule
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Class Schedule
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Access our real-time class schedule with live availability tracking. Book your spot in yoga, HIIT, spin, strength training, and more. Never miss your favorite class with instant notifications.
              </p>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-orange-600 font-semibold">45+ Classes Weekly</span>
                <span className="text-gray-400">•</span>
                <span className="text-orange-600 font-semibold">Real-Time Updates</span>
              </div>
            </div>
          </div>

          {/* Card 2 - Icon Only */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8">
            <div className="w-14 h-14 bg-orange-50 rounded-lg flex items-center justify-center mb-6">
              <Users className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Personal Trainers
            </h3>
            <p className="text-gray-600 mb-6">
              Work with certified professionals holding NASM, ACE, and ISSA certifications. View trainer profiles, specialties, and availability.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Award className="w-4 h-4 text-orange-600" />
                <span>15+ Certified Trainers</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Award className="w-4 h-4 text-orange-600" />
                <span>Nutrition Specialists</span>
              </div>
            </div>
          </div>

          {/* Card 3 - Icon Only */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8">
            <div className="w-14 h-14 bg-orange-50 rounded-lg flex items-center justify-center mb-6">
              <Award className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Membership Tiers
            </h3>
            <p className="text-gray-600 mb-6">
              Compare our flexible membership options designed for every fitness level. From basic access to premium unlimited plans with exclusive perks.
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-700">Basic</span>
                <span className="font-semibold text-orange-600">$29/mo</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-700">Premium</span>
                <span className="font-semibold text-orange-600">$59/mo</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-700">Elite</span>
                <span className="font-semibold text-orange-600">$99/mo</span>
              </div>
            </div>
          </div>

          {/* Featured Card 4 - Large with Image */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <div className="relative h-64">
              <Image 
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80"
                alt="FitForce Success Stories"
                fill
                className="object-cover"
              />
              <div className="absolute top-6 left-6 bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold">
                Real Results
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Success Stories
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Get inspired by real transformation photos and stories from our members. See how dedication and expert guidance create life-changing results in strength, endurance, and confidence.
              </p>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-orange-600 font-semibold">500+ Transformations</span>
                <span className="text-gray-400">•</span>
                <span className="text-orange-600 font-semibold">Verified Results</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;