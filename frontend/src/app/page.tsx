"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomeView } from "@/components/HomeView";
import { MenuView } from "@/components/MenuView";
import { QuizView } from "@/components/QuizView";
import { CheckoutView } from "@/components/CheckoutView";
import { SuccessView } from "@/components/SuccessView";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const { currentView, apiBaseUrl } = useApp();
  const [settings, setSettings] = useState<any | null>(null);

  // Fetch website settings on load
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch(`${apiBaseUrl}/home`);
        const data = await res.json();
        if (data.success && data.data?.settings) {
          setSettings(data.data.settings);
        }
      } catch (e) {
        console.error("Failed to fetch settings in app shell", e);
      }
    };
    fetchSettings();
  }, [apiBaseUrl]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0C0908]">
      
      {/* Dynamic Pill Sticky Navigation */}
      <Navbar />

      {/* Main View Shell Container */}
      <main className="flex-1 w-full pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {currentView === "home" && <HomeView />}
            {currentView === "menu" && <MenuView />}
            {currentView === "quiz" && <QuizView />}
            {currentView === "checkout" && <CheckoutView />}
            {currentView === "success" && <SuccessView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Premium Dark Luxury Footer */}
      <Footer settings={settings} />

    </div>
  );
}
