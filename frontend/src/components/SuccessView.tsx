"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { CheckCircle2, MessageSquare, ArrowRight, ShieldCheck, Ticket, Download, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const SuccessView: React.FC = () => {
  const { latestOrder, whatsappUrl, setView } = useApp();

  const orderCode = latestOrder?.order_code || "ORD-XXXXXXXX-XXXX";
  const customerName = latestOrder?.customer_name || "Abyma";
  const paymentMethod = latestOrder?.payment_method || "qris";
  const totalPay = parseFloat(latestOrder?.total) || 0;
  const orderType = latestOrder?.order_type || "pickup";

  const handleWhatsappRedirect = () => {
    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank");
    }
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-12 md:py-24 text-center">
      
      {/* Animated Success Badge */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 10, stiffness: 100 }}
        className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-8"
      >
        <CheckCircle2 className="h-12 w-12 animate-pulse" />
      </motion.div>

      <h1 className="text-3xl font-extrabold text-white font-outfit mb-3">Pesanan Anda Berhasil Dibuat!</h1>
      <p className="text-xs text-[#A39690] max-w-md mx-auto leading-relaxed mb-8">
        Terima kasih, <span className="text-white font-bold">{customerName}</span>! Pesanan Anda telah tersimpan di sistem kami. Silakan selesaikan pembayaran di bawah ini dan konfirmasi pesanan ke WhatsApp kami.
      </p>

      {/* Order Details Badge Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glassmorphic rounded-3xl p-6 border border-[#D9A05B]/15 shadow-2xl mb-8 text-left relative overflow-hidden"
      >
        <div className="absolute -top-1/4 -right-1/4 h-48 w-48 rounded-full bg-[#8B5E3C]/10 blur-3xl" />
        
        <div className="flex flex-col gap-4 relative z-10">
          
          {/* Order Code */}
          <div className="flex justify-between items-center border-b border-white/5 pb-3.5">
            <span className="text-[10px] font-bold text-[#A39690] uppercase tracking-wider">Kode Pesanan</span>
            <span className="rounded-full bg-[#D9A05B]/10 border border-[#D9A05B]/20 px-3 py-1 text-xs font-black text-[#D9A05B] font-outfit tracking-wide uppercase">
              {orderCode}
            </span>
          </div>

          {/* Details list */}
          <div className="flex justify-between text-xs">
            <span className="text-[#A39690]">Metode Pemesanan</span>
            <span className="text-white font-semibold uppercase tracking-wider text-[10px]">
              {orderType === "pickup" ? "Pickup (Ambil)" : orderType === "delivery" ? "Delivery (Kirim)" : "Dine In (Makan di Tempat)"}
            </span>
          </div>

          <div className="flex justify-between text-xs">
            <span className="text-[#A39690]">Metode Pembayaran</span>
            <span className="text-white font-semibold uppercase tracking-wider text-[10px]">
              {paymentMethod === "qris" ? "Scan QRIS" : paymentMethod === "transfer" ? "Transfer Bank" : "Bayar Cash di Cafe"}
            </span>
          </div>

          <div className="flex justify-between items-center border-t border-white/5 pt-3.5 mt-1">
            <span className="text-xs font-bold text-[#A39690]">Total Pembayaran</span>
            <span className="text-lg font-black text-[#D9A05B] font-outfit">
              Rp {new Intl.NumberFormat("id-ID").format(totalPay)}
            </span>
          </div>

        </div>
      </motion.div>

      {/* CONDITIONAL PAYMENT GUIDE & MOCKUPS */}
      <AnimatePresence>
        {paymentMethod === "qris" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glassmorphic rounded-3xl p-6 border border-white/5 shadow-2xl mb-8 flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-1 rounded-full bg-[#8B5E3C]/10 border border-[#D9A05B]/10 px-2.5 py-0.5 text-[8px] font-extrabold text-[#D9A05B] uppercase tracking-widest mb-4">
              <Sparkles className="h-3 w-3" /> QRIS Pembayaran Instan
            </div>
            
            {/* Elegant QRIS Code Holder */}
            <div className="bg-white p-4 rounded-2xl w-44 h-44 shadow-lg flex items-center justify-center relative overflow-hidden border-2 border-[#D9A05B]/30 group hover:scale-102 transition-all">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://districcoffe.com/payment/mock"
                alt="QRIS Code"
                className="w-full h-full object-contain"
              />
              {/* Decorative Corner Borders */}
              <div className="absolute top-1 left-1 w-4 h-4 border-t-2 border-l-2 border-[#D9A05B]" />
              <div className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2 border-[#D9A05B]" />
              <div className="absolute bottom-1 left-1 w-4 h-4 border-b-2 border-l-2 border-[#D9A05B]" />
              <div className="absolute bottom-1 right-1 w-4 h-4 border-b-2 border-r-2 border-[#D9A05B]" />
            </div>

            <p className="text-[10px] text-[#A39690] leading-relaxed max-w-xs mt-4">
              Silakan screenshot QRIS di atas, lakukan pembayaran di aplikasi E-Wallet Anda (Gopay, OVO, Dana, M-Banking), lalu kirimkan bukti bayarnya melalui tombol WhatsApp di bawah.
            </p>
          </motion.div>
        )}

        {paymentMethod === "transfer" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glassmorphic rounded-3xl p-6 border border-white/5 shadow-2xl mb-8 text-left"
          >
            <span className="text-[10px] font-bold text-[#A39690] uppercase tracking-wider block mb-3">Tujuan Transfer Bank</span>
            <div className="rounded-2xl bg-[#0C0908] p-4 border border-white/5 flex flex-col gap-2">
              <div className="flex justify-between text-xs">
                <span className="text-[#A39690]">Bank Penerima</span>
                <span className="text-white font-extrabold uppercase">Bank Mandiri</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#A39690]">Nomor Rekening</span>
                <span className="text-[#D9A05B] font-bold tracking-wider">123-456-7890</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#A39690]">Nama Pemilik</span>
                <span className="text-white font-semibold">Distric Coffe Indonesia</span>
              </div>
            </div>
            <p className="text-[9px] text-[#A39690] leading-relaxed mt-4">
              Harap transfer tepat sebesar <span className="text-white font-bold">Rp {new Intl.NumberFormat("id-ID").format(totalPay)}</span> agar proses verifikasi kasir dapat berjalan cepat. Kirim struk bank via WhatsApp.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Redirect Big Button */}
      <div className="flex flex-col gap-3 max-w-md mx-auto">
        <button
          onClick={handleWhatsappRedirect}
          className="w-full rounded-full bg-[#25D366] hover:bg-[#20ba5a] py-4 text-xs font-extrabold text-[#0C0908] uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102 gold-glow-hover"
        >
          <MessageSquare className="h-5 w-5 fill-[#0C0908]" /> Selesaikan Pesanan di WhatsApp
        </button>

        <button
          onClick={() => setView("home")}
          className="w-full rounded-full bg-[#161210] hover:bg-[#1F1916] border border-white/5 py-3 px-6 text-xs font-bold text-[#A39690] hover:text-white uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all"
        >
          Kembali ke Beranda
        </button>
      </div>

    </section>
  );
};
