"use client";

import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Concept", href: "#concept" },
    { name: "Why XR", href: "#why-xr" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Roadmap", href: "#roadmap" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-bg-dark/80 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <svg
              viewBox="0 0 100 100"
              className="w-8 h-8 text-accent-cyan transition-transform duration-500 group-hover:rotate-180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer ring */}
              <circle
                cx="50"
                cy="50"
                r="42"
                stroke="currentColor"
                strokeWidth="8"
                className="opacity-90"
              />
              {/* Inner ring */}
              <circle
                cx="50"
                cy="50"
                r="25"
                stroke="currentColor"
                strokeWidth="4"
                strokeDasharray="15 8"
                className="opacity-70"
              />
              {/* Central speak/lens dot */}
              <circle cx="50" cy="50" r="8" fill="currentColor" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-text-primary font-display">
            Lenzigo
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-text-secondary hover:text-accent-cyan transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <a
            href="#roadmap"
            className="px-4 py-2 text-xs font-semibold tracking-wide uppercase border border-accent-cyan/30 text-accent-cyan rounded-full hover:bg-accent-cyan/10 hover:border-accent-cyan transition-all duration-300"
          >
            Explore Concept
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-text-secondary hover:text-text-primary focus:outline-none"
          aria-label="Toggle Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-white/5 absolute top-full left-0 w-full py-4 px-6 flex flex-col gap-4 animate-fade-in">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-medium text-text-secondary hover:text-accent-cyan py-2 transition-colors"
            >
              {item.name}
            </a>
          ))}
          <a
            href="#roadmap"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full text-center px-4 py-2.5 text-xs font-semibold tracking-wide uppercase border border-accent-cyan/30 text-accent-cyan rounded-full hover:bg-accent-cyan/10 transition-all duration-300"
          >
            Explore Concept
          </a>
        </div>
      )}
    </nav>
  );
}
