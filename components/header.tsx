"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-secondary/20">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">BT</span>
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold text-foreground">Blessed Treat</h1>
            <p className="text-xs text-secondary uppercase tracking-wide">Bakery • Fajol, Obantoko</p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#products" className="text-foreground hover:text-accent transition-colors">
            Products
          </Link>
          <Link href="#about" className="text-foreground hover:text-accent transition-colors">
            Our Story
          </Link>
          <Link href="#contact" className="text-foreground hover:text-accent transition-colors">
            Visit
          </Link>
          <button className="bg-primary hover:bg-accent text-white px-6 py-2 rounded-md transition-colors">
            Order & Visit
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className="w-6 h-0.5 bg-foreground"></div>
          <div className="w-6 h-0.5 bg-foreground"></div>
          <div className="w-6 h-0.5 bg-foreground"></div>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-secondary/20 py-4 px-4">
          <Link href="#products" className="block py-2 text-foreground hover:text-accent">
            Products
          </Link>
          <Link href="#about" className="block py-2 text-foreground hover:text-accent">
            Our Story
          </Link>
          <Link href="#contact" className="block py-2 text-foreground hover:text-accent">
            Visit
          </Link>
          <button className="w-full mt-4 bg-primary hover:bg-accent text-white px-6 py-2 rounded-md transition-colors">
            Order & Visit
          </button>
        </div>
      )}
    </header>
  );
}
