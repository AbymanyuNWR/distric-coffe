"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { Coffee, Award, Sparkles, Star, MapPin, Phone, Mail, Clock, ArrowRight, CheckCircle2, Heart } from "lucide-react";
import { motion } from "framer-motion";

export const HomeView: React.FC = () => {
  const { apiBaseUrl, setView } = useApp();
  const [homeData, setHomeData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedCoupon, setCopiedCoupon] = useState<string | null>(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const res = await fetch(`${apiBaseUrl}/home`);
        const data = await res.json();
        if (data.success) {
          setHomeData(data.data);
        }
      } catch (e) {
        console.error("Failed to fetch home payload", e);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, [apiBaseUrl]);

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(null), 2000);
  };

  if (loading) {
    return (
      <div className="flex min-h-[600px] flex-col items-center justify-center gap-4 text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#D9A05B] border-t-transparent"></div>
        <p className="text-sm text-[#A39690] font-semibold">Mengambil racikan beranda...</p>
      </div>
    );
  }

  const s = homeData?.settings || {};
  const bestSellers = homeData?.best_sellers || [];
  const promos = homeData?.active_promos || [];
  const testimonials = homeData?.testimonials || [];
  const galleries = homeData?.galleries || [];

  return (
    <div className="flex flex-col gap-24 overflow-hidden">
      
      {/* 1. HERO BANNER SECTION WITH FLOATING VISUALS */}
      <section className="relative mx-auto max-w-7xl w-full px-6 pt-10 md:pt-20 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Absolute Background Orbs */}
        <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-[#8B5E3C]/10 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-[#D9A05B]/10 blur-3xl" />

        {/* Text Area (Col 7) */}
        <div className="lg:col-span-7 flex flex-col gap-6 relative z-10 text-left">
          
          <div className="inline-flex items-center gap-2 rounded-full bg-[#8B5E3C]/10 border border-[#D9A05B]/10 px-4 py-1.5 text-[10px] font-extrabold text-[#D9A05B] uppercase tracking-widest w-fit">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            {s.tagline || "Tempat Rasa dan Cerita Bertemu"}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-[1.08] font-outfit uppercase tracking-tight">
            Distric <span className="text-gold-gradient">Coffe</span> <br />
            Kopi Terbaik Penuh Rasa
          </h1>

          <p className="text-sm text-[#A39690] leading-relaxed max-w-xl font-medium">
            {s.description || "Menghadirkan racikan kopi premium kelas satu dari biji kopi nusantara pilihan. Proses pemanggangan terkontrol dan sentuhan ahli barista berpengalaman melahirkan secangkir kebahagiaan sejati."}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <button
              onClick={() => setView("menu")}
              className="w-full sm:w-auto rounded-full bg-gradient-to-r from-[#D9A05B] to-[#8B5E3C] py-4 px-8 text-xs font-extrabold text-[#0C0908] uppercase tracking-wider hover:opacity-95 shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102 gold-glow"
            >
              Pesan Sekarang <ArrowRight className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={() => setView("quiz")}
              className="w-full sm:w-auto rounded-full bg-[#161210] hover:bg-[#1F1916] border border-white/5 py-4 px-8 text-xs font-extrabold text-[#A39690] hover:text-white uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all border-[#D9A05B]/10"
            >
              Coba Kuis Rekomendasi
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 border-t border-white/5 pt-8 mt-4 text-[#A39690] text-xs">
            <div>
              <span className="block text-2xl font-black text-white font-outfit">100%</span>
              <span className="block text-[10px] uppercase font-semibold tracking-wider mt-0.5">Biji Kopi Asli</span>
            </div>
            <div>
              <span className="block text-2xl font-black text-white font-outfit">15+</span>
              <span className="block text-[10px] uppercase font-semibold tracking-wider mt-0.5">Varian Menu</span>
            </div>
            <div>
              <span className="block text-2xl font-black text-white font-outfit">4.9★</span>
              <span className="block text-[10px] uppercase font-semibold tracking-wider mt-0.5">Rating Pelanggan</span>
            </div>
          </div>
        </div>

        {/* 3D Visual Splash Area (Col 5) */}
        <div className="lg:col-span-5 flex items-center justify-center relative select-none">
          {/* Main Visual Image Holder */}
          <div className="relative h-[340px] w-[340px] md:h-[400px] md:w-[400px] flex items-center justify-center">
            {/* Spinning Golden Splash Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#8B5E3C]/20 to-[#D9A05B]/5 rounded-full blur-2xl" />
            
            {/* Floating Bean 1 */}
            <div className="absolute top-12 left-10 z-20 h-10 w-10 drop-shadow-2xl animate-float-slow-1">
              <span className="text-3xl">🫘</span>
            </div>
            {/* Floating Bean 2 */}
            <div className="absolute bottom-16 right-8 z-20 h-8 w-8 drop-shadow-2xl animate-float-slow-2">
              <span className="text-2xl">🫘</span>
            </div>
            {/* Floating Bean 3 */}
            <div className="absolute top-1/2 right-12 z-20 h-6 w-6 drop-shadow-2xl animate-float-slow-3">
              <span className="text-xl">🫘</span>
            </div>

            {/* Signature Coffee Splash Cup */}
            <motion.div
              initial={{ rotate: -10, scale: 0.9 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", damping: 10 }}
              className="relative z-10 h-72 w-72 md:h-80 md:w-80 border-4 border-[#D9A05B]/10 rounded-full overflow-hidden shadow-2xl p-4 bg-[#161210]/40 backdrop-blur-md flex items-center justify-center"
            >
              <img
                src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600"
                alt="Signature Coffee Splash"
                className="h-full w-full object-cover rounded-full"
              />
            </motion.div>

            {/* Gold Accent Ring */}
            <div className="absolute inset-2 border-2 border-dashed border-[#D9A05B]/20 rounded-full animate-spin-slow" />
          </div>
        </div>
      </section>

      {/* 2. PROMOTIONS TICKETS GRID */}
      {promos.length > 0 && (
        <section className="mx-auto max-w-7xl w-full px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-extrabold text-white font-outfit uppercase tracking-wider">Voucher Promo Diskon</h2>
            <p className="text-xs text-[#A39690] mt-1">Salin kode kupon dan pakai di checkout untuk menikmati penawaran khusus kami</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promos.map((promo: any) => (
              <div 
                key={promo.id}
                onClick={() => handleCopyCoupon(promo.code)}
                className="rounded-2xl bg-gradient-to-br from-[#161210] to-[#0C0908] border border-[#D9A05B]/20 p-5 flex items-center justify-between shadow-xl cursor-pointer hover:border-[#D9A05B]/40 transition-all group relative overflow-hidden"
              >
                {/* Decorative cutouts of voucher coupon */}
                <div className="absolute top-1/2 -left-3 h-6 w-6 rounded-full bg-[#0C0908] border-r border-[#D9A05B]/20 -translate-y-1/2" />
                <div className="absolute top-1/2 -right-3 h-6 w-6 rounded-full bg-[#0C0908] border-l border-[#D9A05B]/20 -translate-y-1/2" />

                <div className="flex-1 min-w-0 pr-4 pl-3">
                  <span className="block text-[9px] uppercase font-extrabold tracking-widest text-[#D9A05B] mb-0.5">Dapatkan Diskon</span>
                  <h4 className="text-lg font-black text-white font-outfit">
                    {promo.discount_type === "percentage" ? `${promo.discount_value}%` : `Rp ${new Intl.NumberFormat("id-ID").format(promo.discount_value)}`}
                  </h4>
                  <p className="text-[10px] text-[#A39690] truncate mt-1">{promo.description || promo.name}</p>
                </div>
                
                <div className="border-l border-white/10 pl-5 flex flex-col items-center shrink-0">
                  <span className="rounded-lg bg-[#8B5E3C]/20 border border-[#D9A05B]/10 px-3 py-1.5 text-xs font-black text-[#D9A05B] font-outfit uppercase tracking-widest group-hover:scale-105 transition-all">
                    {copiedCoupon === promo.code ? "Copied!" : promo.code}
                  </span>
                  <span className="block text-[8px] text-[#A39690] mt-1.5 uppercase font-medium tracking-widest">Salin Kode</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. FEATURED BEST SELLERS */}
      {bestSellers.length > 0 && (
        <section className="mx-auto max-w-7xl w-full px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 text-left">
            <div>
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#D9A05B] mb-1 block">Menu Terlaris</span>
              <h2 className="text-3xl font-extrabold text-white font-outfit uppercase tracking-wider">Favorit Distric Coffe</h2>
            </div>
            <button
              onClick={() => setView("menu")}
              className="flex items-center gap-1 text-xs font-bold text-[#D9A05B] hover:text-white uppercase tracking-widest cursor-pointer transition-all border-b border-[#D9A05B]/30 pb-0.5"
            >
              Lihat Semua Menu <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestSellers.slice(0, 3).map((p: any) => (
              <div 
                key={p.id}
                className="glassmorphic-card p-4 relative flex flex-col justify-between"
              >
                <div>
                  {p.badge && (
                    <span className="absolute top-4 left-4 z-10 rounded-full bg-[#8B5E3C] px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-widest text-white shadow-md">
                      {p.badge}
                    </span>
                  )}

                  <div className="h-48 w-full rounded-2xl bg-[#0C0908] overflow-hidden mb-4 border border-white/5">
                    <img
                      src={p.image ? `http://127.0.0.1:3030/storage/${p.image}` : "images/caramel_latte.jpg"}
                      alt={p.name}
                      className="h-full w-full object-cover hover:scale-105 transition-all duration-500"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600";
                      }}
                    />
                  </div>

                  <h3 className="text-base font-extrabold text-white font-outfit uppercase tracking-tight">{p.name}</h3>
                  <p className="text-xs text-[#A39690] line-clamp-2 mt-1 leading-relaxed">{p.short_description}</p>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                  <span className="text-sm font-black text-[#D9A05B] font-outfit">Rp {new Intl.NumberFormat("id-ID").format(p.base_price)}</span>
                  <button
                    onClick={() => setView("menu")}
                    className="rounded-full bg-[#161210] hover:bg-[#1F1916] border border-[#D9A05B]/20 text-[#D9A05B] hover:text-white px-4 py-2.5 text-xs font-bold uppercase transition-all cursor-pointer shadow-inner"
                  >
                    Pesan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. CLIENT TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="mx-auto max-w-5xl w-full px-6">
          <div className="text-center mb-10">
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#D9A05B] mb-1 block">Testimoni Pelanggan</span>
            <h2 className="text-2xl font-extrabold text-white font-outfit uppercase tracking-wider">Apa Kata Mereka?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 4).map((t: any) => (
              <div 
                key={t.id}
                className="glassmorphic-card p-5 border border-white/5 flex flex-col justify-between text-left"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#D9A05B] mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-[#D9A05B] text-[#D9A05B]" />
                    ))}
                  </div>
                  <p className="text-xs text-[#A39690] leading-relaxed italic">
                    "{t.message}"
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/5">
                  <div className="h-10 w-10 rounded-full bg-[#8B5E3C]/20 border border-white/10 overflow-hidden shrink-0">
                    <img
                      src={t.photo ? `http://127.0.0.1:3030/storage/${t.photo}` : "https://api.dicebear.com/7.x/pixel-art/svg?seed=coffee"}
                      alt={t.customer_name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-outfit">{t.customer_name}</h4>
                    {t.favorite_product && (
                      <span className="block text-[8px] text-[#D9A05B] uppercase font-bold tracking-widest mt-0.5">
                        Kopi Terfavorit: {t.favorite_product}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. CAFE AMBIENCE GALLERY */}
      {galleries.length > 0 && (
        <section className="mx-auto max-w-7xl w-full px-6">
          <div className="text-center mb-10">
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#D9A05B] mb-1 block">Aktivitas & Ambience</span>
            <h2 className="text-2xl font-extrabold text-white font-outfit uppercase tracking-wider">Galeri Cafe Kami</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleries.slice(0, 8).map((gal: any) => (
              <div 
                key={gal.id}
                className="h-48 rounded-2xl bg-[#0C0908] overflow-hidden border border-white/5 shadow-md relative group"
              >
                <img
                  src={`http://127.0.0.1:3030/storage/${gal.image}`}
                  alt={gal.title || "Gallery"}
                  className="h-full w-full object-cover hover:scale-105 transition-all duration-500"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=400";
                  }}
                />
                {gal.title && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">{gal.title}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. CONTACT DETAILS CARD & MAP LOCATION */}
      <section className="mx-auto max-w-5xl w-full px-6 mb-12">
        <div className="glassmorphic rounded-3xl p-6 md:p-10 border border-white/5 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          <div className="text-left flex flex-col gap-5">
            <div>
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#D9A05B] mb-1 block">Kunjungi Cafe</span>
              <h2 className="text-2xl font-extrabold text-white font-outfit uppercase tracking-wider">Hubungi & Hubungkan</h2>
            </div>

            <p className="text-xs text-[#A39690] leading-relaxed max-w-sm">
              Ingin mengadakan acara khusus, rapat kantor, atau kumpul keluarga? Hubungi tim admin kami via Telepon atau email resmi.
            </p>

            <div className="flex flex-col gap-4 text-xs mt-2 text-[#A39690]">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8B5E3C]/20 text-[#D9A05B]">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-wider">Telepon Kantor</span>
                  <span className="block text-white font-bold font-outfit mt-0.5">{s.phone || "+62 812-3456-7890"}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8B5E3C]/20 text-[#D9A05B]">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-wider">Email Resmi</span>
                  <span className="block text-white font-bold font-outfit mt-0.5">{s.email || "hello@districcoffe.com"}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8B5E3C]/20 text-[#D9A05B]">
                  <Clock className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-wider">Jam Operasional</span>
                  <span className="block text-white font-bold font-outfit mt-0.5">{s.opening_hours || "Senin - Minggu: 09.00 - 22.00 WIB"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Maps Holder */}
          <div className="h-64 rounded-2xl overflow-hidden border border-white/5 relative bg-[#0C0908] shadow-inner flex items-center justify-center">
            {s.google_maps_embed ? (
              <div 
                className="w-full h-full"
                dangerouslySetInnerHTML={{ __html: s.google_maps_embed }}
              />
            ) : (
              <iframe
                title="District Coffe Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.918987483669!2d106.824249114769!3d-6.274384995458584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f36f3c2c10b5%3A0xe54d310e53a96de4!2sKemang!5e0!3m2!1sid!2sid!4v1652876000000!5m2!1sid!2sid"
                className="w-full h-full border-0 grayscale invert opacity-80"
                allowFullScreen={false}
                loading="lazy"
              />
            )}
            <div className="absolute top-3 left-3 bg-[#161210]/95 border border-white/5 px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-md">
              <MapPin className="h-3.5 w-3.5 text-[#D9A05B]" />
              <span className="text-[9px] font-bold text-white uppercase tracking-wider">Kemang, Jakarta Selatan</span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
