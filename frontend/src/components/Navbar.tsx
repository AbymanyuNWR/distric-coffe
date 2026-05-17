"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { ShoppingBag, Menu, X, Coffee, Award, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar: React.FC = () => {
  const { currentView, setView, cart } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const totalItems = cart.reduce((acc, c) => acc + c.quantity, 0);

  const menuItems = [
    { id: "home", label: "Beranda", icon: Coffee },
    { id: "menu", label: "Menu Kopi", icon: Award },
    { id: "quiz", label: "Rekomendasi Kuis", icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-4 py-4 md:px-8">
      <nav className="mx-auto max-w-7xl glassmorphic rounded-full px-6 py-3 transition-all duration-300 md:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <button
            onClick={() => setView("home")}
            className="flex items-center gap-2 cursor-pointer group text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#D9A05B] to-[#8B5E3C] shadow-lg group-hover:scale-105 transition-all">
              <Coffee className="h-5 w-5 text-[#0C0908]" />
            </div>
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-white font-outfit uppercase">
                Distric <span className="text-[#D9A05B]">Coffe</span>
              </span>
              <span className="block text-[9px] text-[#A39690] uppercase tracking-widest font-medium">
                Premium Roast
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setView(item.id as any)}
                  className={`flex items-center gap-1.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "text-[#D9A05B]"
                      : "text-[#A39690] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Cart Icon & Mobile Toggles */}
          <div className="flex items-center gap-4">
            
            {/* Cart Icon */}
            <button
              onClick={() => setView("menu")} // Clicking cart navigates to Menu/Cart sidebar
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#161210] hover:bg-[#1F1916] text-[#D9A05B] hover:text-white transition-all cursor-pointer border border-white/5"
            >
              <ShoppingBag className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#8B5E3C] text-[10px] font-bold text-white shadow-md animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>

            {/* CTA Button */}
            <button
              onClick={() => setView("menu")}
              className="hidden md:block rounded-full bg-gradient-to-r from-[#D9A05B] to-[#8B5E3C] px-5 py-2 text-xs font-bold text-[#0C0908] hover:opacity-90 shadow-md hover:scale-102 transition-all cursor-pointer uppercase tracking-wider"
            >
              Pesan Sekarang
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#A39690] hover:text-white hover:bg-[#161210] md:hidden cursor-pointer transition-all"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute left-4 right-4 mt-2 rounded-2xl glassmorphic p-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setView(item.id as any);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                      isActive
                        ? "bg-[#8B5E3C]/20 text-[#D9A05B]"
                        : "text-[#A39690] hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </button>
                );
              })}
              <button
                onClick={() => {
                  setView("menu");
                  setIsOpen(false);
                }}
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#D9A05B] to-[#8B5E3C] py-3 text-center text-sm font-bold text-[#0C0908] uppercase tracking-wider"
              >
                Pesan Sekarang
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
