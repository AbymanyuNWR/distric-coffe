"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { Coffee, Phone, Mail, MapPin, Clock, Instagram, Send } from "lucide-react";

export const Footer: React.FC<{ settings?: any }> = ({ settings }) => {
  const { setView } = useApp();

  const siteName = settings?.site_name || "Distric Coffe";
  const tagline = settings?.tagline || "Tempat Rasa dan Cerita Bertemu";
  const phone = settings?.phone || "+62 812-3456-7890";
  const email = settings?.email || "hello@districcoffe.com";
  const address = settings?.address || "Jl. Kopi Premium No. 45, Jakarta Selatan";
  const openingHours = settings?.opening_hours || "Senin - Minggu: 09.00 - 22.00 WIB";
  const instagram = settings?.instagram_url || "https://instagram.com/districcoffe";
  const tiktok = settings?.tiktok_url || "https://tiktok.com/@districcoffe";
  const footerText = settings?.footer_text || `© ${new Date().getFullYear()} Distric Coffe. All Rights Reserved.`;

  return (
    <footer className="w-full bg-[#0C0908] border-t border-[#D9A05B]/10 pt-16 pb-8 px-6 md:px-12 mt-auto">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        
        {/* Brand Block */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8B5E3C]">
              <Coffee className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-extrabold text-white font-outfit uppercase">
              Distric <span className="text-[#D9A05B]">Coffe</span>
            </span>
          </div>
          <p className="text-xs text-[#A39690] leading-relaxed max-w-xs">
            {settings?.description || "Menghadirkan racikan kopi premium dari biji kopi nusantara pilihan. Tempat ternyaman untuk berdiskusi, bekerja, dan merayakan hari."}
          </p>
          <div className="flex items-center gap-3 mt-2">
            <a href={instagram} target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#161210] border border-white/5 text-[#A39690] hover:text-[#D9A05B] hover:border-[#D9A05B]/20 transition-all">
              <Instagram className="h-4 w-4" />
            </a>
            <a href={tiktok} target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#161210] border border-white/5 text-[#A39690] hover:text-[#D9A05B] hover:border-[#D9A05B]/20 transition-all">
              <Send className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Navigation links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold text-white font-outfit uppercase tracking-wider">Navigasi</h4>
          <ul className="flex flex-col gap-2.5 text-xs text-[#A39690]">
            <li>
              <button onClick={() => setView("home")} className="hover:text-[#D9A05B] cursor-pointer transition-all">Beranda</button>
            </li>
            <li>
              <button onClick={() => setView("menu")} className="hover:text-[#D9A05B] cursor-pointer transition-all">Menu Kopi & Cemilan</button>
            </li>
            <li>
              <button onClick={() => setView("quiz")} className="hover:text-[#D9A05B] cursor-pointer transition-all">Temukan Kopimu (Kuis)</button>
            </li>
          </ul>
        </div>

        {/* Contact links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold text-white font-outfit uppercase tracking-wider">Hubungi Kami</h4>
          <ul className="flex flex-col gap-3 text-xs text-[#A39690]">
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#D9A05B]" />
              <span>{phone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#D9A05B]" />
              <span>{email}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-[#D9A05B]" />
              <span>{openingHours}</span>
            </li>
          </ul>
        </div>

        {/* Address and Location block */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold text-white font-outfit uppercase tracking-wider">Lokasi Kami</h4>
          <div className="flex items-start gap-2.5 text-xs text-[#A39690]">
            <MapPin className="h-4 w-4 text-[#D9A05B] shrink-0 mt-0.5" />
            <span className="leading-relaxed">{address}</span>
          </div>
          <button 
            onClick={() => setView("home")} 
            className="w-fit text-[10px] uppercase font-bold tracking-wider text-[#D9A05B] hover:text-white border-b border-[#D9A05B] pb-0.5 cursor-pointer mt-1"
          >
            Lihat Peta Lokasi
          </button>
        </div>

      </div>

      <div className="mx-auto max-w-7xl pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#A39690] tracking-wider uppercase">
        <span>{footerText}</span>
        <span className="text-white/20">Designed with ❤️ for premium experience</span>
      </div>
    </footer>
  );
};
