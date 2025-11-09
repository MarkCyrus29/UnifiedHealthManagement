"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Activity } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/philosophy", label: "Philosophy" },
    { href: "/companies", label: "Companies" },
    { href: "/privacy", label: "Privacy Policy" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-lg shadow-lg py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="group flex items-center gap-3 hover:opacity-80 transition-all"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div
                className={`p-2 rounded-xl transition-all ${
                  isScrolled
                    ? "bg-linear-to-br from-teal-600 to-emerald-600"
                    : "bg-white"
                }`}
              >
                <Activity
                  className={`w-6 h-6 transition-colors ${
                    isScrolled ? "text-white" : "text-teal-600"
                  }`}
                />
              </div>
              <div>
                <div
                  className={`transition-colors ${
                    isScrolled ? "text-gray-900" : "text-white"
                  }`}
                >
                  UnifiedHealth
                </div>
                <div
                  className={`text-xs transition-colors ${
                    isScrolled ? "text-gray-600" : "text-teal-100"
                  }`}
                >
                  Management
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-6 py-2.5 rounded-full transition-all duration-300 relative overflow-hidden group ${
                    isScrolled
                      ? "text-gray-700 hover:bg-gray-100"
                      : "text-white hover:bg-white/20"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity ${
                      isScrolled
                        ? "bg-linear-to-r from-teal-50 to-emerald-50"
                        : "bg-white/10"
                    }`}
                  />
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled
                  ? "text-gray-900 hover:bg-gray-100"
                  : "text-white hover:bg-white/20"
              }`}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-white transition-all duration-500 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 px-6">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`w-full max-w-sm text-center transition-all duration-500 ${
                isMobileMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="px-8 py-4 rounded-2xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all">
                {item.label}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
