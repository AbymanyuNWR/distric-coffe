"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { ShoppingBag, ArrowLeft, Send, Sparkles, Home, Clock, Coffee, ShieldCheck, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

export const CheckoutView: React.FC = () => {
  const { 
    cart, 
    promoCode, 
    promoDiscount, 
    setView, 
    apiBaseUrl, 
    setLatestOrder, 
    setWhatsappUrl,
    clearCart
  } = useApp();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderType, setOrderType] = useState<"pickup" | "delivery" | "dine_in">("pickup");
  const [pickupTime, setPickupTime] = useState("10:00");
  const [dineInTime, setDineInTime] = useState("12:00");
  const [peopleCount, setPeopleCount] = useState("1");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"qris" | "transfer" | "cash">("qris");
  const [orderNote, setOrderNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const cartSubtotal = cart.reduce((acc, c) => acc + c.subtotal, 0);
  const cartDiscountAmount = promoDiscount > 0 ? (promoDiscount < 100 ? (cartSubtotal * promoDiscount) / 100 : promoDiscount) : 0;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscountAmount);

  const handleSubmitCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      setFormError("Nama dan nomor WhatsApp wajib diisi.");
      return;
    }
    if (orderType === "delivery" && !deliveryAddress) {
      setFormError("Alamat pengiriman wajib diisi untuk metode Delivery.");
      return;
    }

    setFormError("");
    setSubmitting(true);

    const payload = {
      customer_name: customerName,
      customer_phone: customerPhone,
      order_type: orderType,
      pickup_time: orderType === "pickup" ? pickupTime : null,
      dine_in_time: orderType === "dine_in" ? dineInTime : null,
      people_count: orderType === "dine_in" ? parseInt(peopleCount) || 1 : null,
      delivery_address: orderType === "delivery" ? deliveryAddress : null,
      payment_method: paymentMethod,
      note: orderNote,
      promo_code: promoCode || null,
      items: cart.map((c) => ({
        product_id: c.product_id,
        variant_id: c.variant_id,
        sugar_level: c.sugar_level,
        ice_level: c.ice_level,
        quantity: c.quantity,
        note: c.note,
        addons: c.addon_ids,
      })),
    };

    try {
      const res = await fetch(`${apiBaseUrl}/orders/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        setLatestOrder(data.order);
        setWhatsappUrl(data.whatsapp_url);
        clearCart(); // Empty client-side cart
        setView("success"); // Redirect to success screen
      } else {
        setFormError(data.message || "Gagal memproses pesanan. Periksa stok item Anda.");
      }
    } catch (e) {
      setFormError("Gagal mengirim pesanan ke server. Periksa koneksi internet.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 md:py-16">
      
      {/* Back to menu button */}
      <button
        onClick={() => setView("menu")}
        className="flex items-center gap-1.5 text-xs font-bold text-[#A39690] hover:text-white uppercase tracking-widest mb-8 cursor-pointer transition-all"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Daftar Menu
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT: Checkout Form Details (Col Span 2) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          <div className="glassmorphic rounded-3xl p-6 md:p-8 border border-white/5">
            <h2 className="text-xl font-extrabold text-gold-gradient font-outfit uppercase tracking-wider mb-6">Detail Pelanggan & Metode</h2>
            
            <form onSubmit={handleSubmitCheckout} className="flex flex-col gap-5">
              
              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-[#A39690]">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Abyma"
                    className="w-full rounded-xl bg-[#0C0908] border border-white/5 p-3.5 text-xs text-white focus:outline-none focus:border-[#D9A05B]/30"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-wider text-[#A39690]">Nomor WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full rounded-xl bg-[#0C0908] border border-white/5 p-3.5 text-xs text-white focus:outline-none focus:border-[#D9A05B]/30"
                  />
                </div>
              </div>

              {/* Order Type Tabs */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-bold tracking-wider text-[#A39690]">Metode Pemesanan</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "pickup", label: "Pickup", icon: Clock },
                    { id: "delivery", label: "Delivery", icon: Home },
                    { id: "dine_in", label: "Dine In", icon: Coffee },
                  ].map((t) => {
                    const isSelected = orderType === t.id;
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setOrderType(t.id as any)}
                        className={`rounded-xl py-3 border text-xs font-bold tracking-wider cursor-pointer uppercase flex items-center justify-center gap-2 transition-all ${
                          isSelected
                            ? "border-[#D9A05B] bg-[#8B5E3C]/10 text-white"
                            : "border-white/5 bg-[#161210] hover:bg-[#1F1916] text-[#A39690]"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conditional Inputs based on Order Type */}
              {orderType === "pickup" && (
                <motion.div 
                  initial={{ opacity: 0, y: -5 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="flex flex-col gap-1.5"
                >
                  <label className="text-[10px] uppercase font-bold tracking-wider text-[#A39690]">Jam Rencana Ambil Kopi</label>
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full rounded-xl bg-[#0C0908] border border-white/5 p-3.5 text-xs text-white focus:outline-none focus:border-[#D9A05B]/30"
                  />
                </motion.div>
              )}

              {orderType === "delivery" && (
                <motion.div 
                  initial={{ opacity: 0, y: -5 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="flex flex-col gap-1.5"
                >
                  <label className="text-[10px] uppercase font-bold tracking-wider text-[#A39690]">Alamat Lengkap Pengiriman</label>
                  <textarea
                    rows={3}
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Tulis alamat rumah, nomor rumah, RT/RW, kelurahan secara lengkap..."
                    className="w-full rounded-xl bg-[#0C0908] border border-white/5 p-3.5 text-xs text-white focus:outline-none focus:border-[#D9A05B]/30"
                  />
                </motion.div>
              )}

              {orderType === "dine_in" && (
                <motion.div 
                  initial={{ opacity: 0, y: -5 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-[#A39690]">Jam Booking Meja</label>
                    <input
                      type="time"
                      value={dineInTime}
                      onChange={(e) => setDineInTime(e.target.value)}
                      className="w-full rounded-xl bg-[#0C0908] border border-white/5 p-3.5 text-xs text-white focus:outline-none focus:border-[#D9A05B]/30"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-[#A39690]">Jumlah Orang</label>
                    <input
                      type="number"
                      min={1}
                      value={peopleCount}
                      onChange={(e) => setPeopleCount(e.target.value)}
                      className="w-full rounded-xl bg-[#0C0908] border border-white/5 p-3.5 text-xs text-white focus:outline-none focus:border-[#D9A05B]/30"
                    />
                  </div>
                </motion.div>
              )}

              {/* Payment Method Option */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-bold tracking-wider text-[#A39690]">Metode Pembayaran</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "qris", label: "QRIS", desc: "Scan Barcode Instan" },
                    { id: "transfer", label: "Transfer Bank", desc: "BCA/Mandiri" },
                    { id: "cash", label: "Dine In/Cash", desc: "Bayar di Kasir" },
                  ].map((p) => {
                    const isSelected = paymentMethod === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPaymentMethod(p.id as any)}
                        className={`rounded-xl p-3 border text-left cursor-pointer transition-all flex flex-col gap-0.5 ${
                          isSelected
                            ? "border-[#D9A05B] bg-[#8B5E3C]/10 text-white"
                            : "border-white/5 bg-[#161210] hover:bg-[#1F1916] text-[#A39690]"
                        }`}
                      >
                        <span className="text-xs font-bold uppercase tracking-wider">{p.label}</span>
                        <span className="text-[8px] text-[#A39690] font-medium leading-none">{p.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* General Note */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold tracking-wider text-[#A39690]">Catatan Tambahan untuk Barista</label>
                <textarea
                  rows={2}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Contoh: Es dipisah, double espresso shot, dll..."
                  className="w-full rounded-xl bg-[#0C0908] border border-white/5 p-3.5 text-xs text-white focus:outline-none focus:border-[#D9A05B]/30"
                />
              </div>

              {formError && (
                <div className="rounded-xl bg-red-950/40 border border-red-500/20 p-3.5 text-xs text-red-400 font-semibold flex items-center gap-2">
                  <HelpCircle className="h-4 w-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Checkout Submission button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-gradient-to-r from-[#D9A05B] to-[#8B5E3C] py-4 text-xs font-extrabold text-[#0C0908] uppercase tracking-wider hover:opacity-95 shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102 mt-4"
              >
                <Send className="h-4.5 w-4.5" /> 
                {submitting ? "Memproses Checkout..." : "Proses Checkout & Kirim ke WhatsApp"}
              </button>

            </form>
          </div>
        </div>

        {/* RIGHT: Order Summary Review (Col Span 1) */}
        <div className="lg:col-span-1">
          <div className="glassmorphic rounded-3xl p-5 border border-white/5 sticky top-24">
            <h3 className="text-base font-extrabold text-white font-outfit uppercase tracking-wider border-b border-white/5 pb-4 mb-4">Review Ringkasan</h3>
            
            <div className="flex flex-col gap-3.5 mb-6 max-h-60 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-white/5">
              {cart.map((item, index) => (
                <div key={index} className="flex justify-between items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-white block truncate uppercase tracking-tight">{item.product_name}</span>
                    <span className="text-[9px] text-[#A39690] block truncate mt-0.5">
                      {item.variant_name && `${item.variant_name} | `} Qty: {item.quantity}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-white shrink-0">Rp {numberFormat(item.subtotal)}</span>
                </div>
              ))}
            </div>

            {/* Receipt Summary values */}
            <div className="border-t border-white/5 pt-4 flex flex-col gap-2.5 text-xs text-[#A39690] mb-6">
              <div className="flex justify-between">
                <span>Subtotal Belanja</span>
                <span className="text-white font-semibold">Rp {numberFormat(cartSubtotal)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Promo ({promoCode})</span>
                  <span className="font-semibold">- Rp {numberFormat(cartDiscountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-white pt-2.5 border-t border-white/5">
                <span>TOTAL AKHIR</span>
                <span className="text-[#D9A05B] font-extrabold font-outfit">Rp {numberFormat(cartTotal)}</span>
              </div>
            </div>

            {/* Premium security elements */}
            <div className="rounded-2xl bg-[#161210]/95 border border-white/5 p-3 flex gap-3 items-center">
              <ShieldCheck className="h-8 w-8 text-[#D9A05B] shrink-0" />
              <div>
                <span className="block text-[9px] font-bold text-white uppercase tracking-wider">Garansi Transaksi Aman</span>
                <p className="text-[8px] text-[#A39690] leading-normal">Data pesanan Anda langsung diarahkan ke kasir via WhatsApp resmi kami.</p>
              </div>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
};

// Formatting Helper inside file
const numberFormat = (val: any) => {
  const num = parseFloat(val) || 0;
  return new Intl.NumberFormat("id-ID").format(num);
};
