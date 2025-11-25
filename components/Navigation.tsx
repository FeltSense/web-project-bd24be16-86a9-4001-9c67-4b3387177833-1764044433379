'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Dumbbell } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: 'Services' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#trainers', label: 'Trainers' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-neutral-800">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-white font-black text-2xl uppercase tracking-tight">
            <Dumbbell className="w-8 h-8 text-orange-600" />
            <span>FitForce</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-neutral-300 hover:text-white font-medium uppercase tracking-wide text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#join"
              className="bg-orange-600 text-white px-6 py-3 font-bold uppercase tracking-wide text-sm hover:bg-orange-700 transition-colors"
            >
              Join Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-6 border-t border-neutral-800">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-neutral-300 hover:text-white font-medium uppercase tracking-wide text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#join"
                onClick={() => setIsOpen(false)}
                className="bg-orange-600 text-white px-6 py-3 font-bold uppercase tracking-wide text-sm hover:bg-orange-700 transition-colors text-center"
              >
                Join Now
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
