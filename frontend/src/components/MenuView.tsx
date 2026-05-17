"use client";

import React, { useState, useEffect } from "react";
import { useApp, CartItem } from "@/context/AppContext";
import { Search, ShoppingBag, X, Plus, Minus, Check, Sliders, Ticket, AlertCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const MenuView: React.FC = () => {
  const { 
    apiBaseUrl, 
    cart, 
    addToCart, 
    updateQuantity, 
    removeFromCart, 
    setView,
    promoCode,
    promoDiscount,
    promoError,
    promoSuccess,
    applyPromo,
    removePromo
  } = useApp();

  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  
  // Customization Modal State
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<any | null>(null);
  const [sugarLevel, setSugarLevel] = useState<string>("Normal");
  const [iceLevel, setIceLevel] = useState<string>("Normal");
  const [selectedAddons, setSelectedAddons] = useState<any[]>([]);
  const [itemQuantity, setItemQuantity] = useState<number>(1);
  const [itemNote, setItemNote] = useState<string>("");

  // Coupon Input State
  const [couponInput, setCouponInput] = useState<string>("");
  const [validatingCoupon, setValidatingCoupon] = useState<boolean>(false);

  // Fetch initial menu data
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const catRes = await fetch(`${apiBaseUrl}/categories`);
        const catData = await catRes.json();
        if (catData.success) {
          setCategories(catData.data);
        }

        const prodRes = await fetch(`${apiBaseUrl}/products`);
        const prodData = await prodRes.json();
        if (prodData.success) {
          setProducts(prodData.data);
        }
      } catch (e) {
        console.error("Failed to fetch menu data", e);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, [apiBaseUrl]);

  // Sync coupon input on mount if already applied
  useEffect(() => {
    if (promoCode) {
      setCouponInput(promoCode);
    }
  }, [promoCode]);

  // Open modal & reset states
  const openCustomizer = (product: any) => {
    setSelectedProduct(product);
    
    // Default to first variant if exists
    if (product.variants && product.variants.length > 0) {
      setSelectedVariant(product.variants[0]);
    } else {
      setSelectedVariant(null);
    }
    
    setSugarLevel("Normal");
    setIceLevel("Normal");
    setSelectedAddons([]);
    setItemQuantity(1);
    setItemNote("");
  };

  const handleToggleAddon = (addon: any) => {
    const isSelected = selectedAddons.some((a) => a.id === addon.id);
    if (isSelected) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const calculateCustomizedPrice = () => {
    if (!selectedProduct) return 0;
    const base = selectedVariant ? parseFloat(selectedVariant.price) : parseFloat(selectedProduct.base_price);
    const addonsTotal = selectedAddons.reduce((acc, a) => acc + parseFloat(a.price), 0);
    return base + addonsTotal;
  };

  const handleAddToCartSubmit = () => {
    if (!selectedProduct) return;
    
    const price = selectedVariant ? parseFloat(selectedVariant.price) : parseFloat(selectedProduct.base_price);

    addToCart({
      product_id: selectedProduct.id,
      product_name: selectedProduct.name,
      image: selectedProduct.image || "images/caramel_latte.jpg",
      variant_id: selectedVariant ? selectedVariant.id : null,
      variant_name: selectedVariant ? selectedVariant.name : null,
      sugar_level: sugarLevel,
      ice_level: iceLevel,
      quantity: itemQuantity,
      price: price,
      note: itemNote,
      addon_ids: selectedAddons.map((a) => a.id),
      addons: selectedAddons.map((a) => ({ id: a.id, name: a.name, price: parseFloat(a.price) })),
    });

    setSelectedProduct(null); // Close Modal
  };

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    setValidatingCoupon(true);
    await applyPromo(couponInput);
    setValidatingCoupon(false);
  };

  // Filter items
  const filteredProducts = products.filter((p) => {
    const matchCategory = selectedCategory === "all" || p.category_id.toString() === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        (p.short_description && p.short_description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCategory && matchSearch;
  });

  const cartSubtotal = cart.reduce((acc, c) => acc + c.subtotal, 0);
  const cartDiscountAmount = promoDiscount > 0 ? (promoDiscount < 100 ? (cartSubtotal * promoDiscount) / 100 : promoDiscount) : 0;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscountAmount);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 md:py-16">
      
      {/* Grid wrapper for Menu & Sidebar Cart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT & CENTER: Products & Filters (Col Span 2) */}
        <div className="lg:col-span-2">
          
          {/* Header Search and Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-extrabold text-gold-gradient font-outfit uppercase tracking-tight">Katalog Kopi & Cemilan</h2>
              <p className="text-xs text-[#A39690] mt-1">Pilih racikan kopi terbaik buatan barista bersertifikasi kami</p>
            </div>
            
            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari Caramel Latte, Matcha..."
                className="w-full rounded-full bg-[#161210] border border-white/5 px-5 py-3 pl-11 text-xs text-white focus:outline-none focus:border-[#D9A05B]/30 placeholder-[#A39690]/60 transition-all font-semibold shadow-inner"
              />
              <Search className="absolute left-4 top-3.5 h-4 w-4 text-[#A39690]" />
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-thin scrollbar-thumb-white/5">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-5 py-2.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                selectedCategory === "all"
                  ? "bg-gradient-to-r from-[#D9A05B] to-[#8B5E3C] border-[#D9A05B] text-[#0C0908]"
                  : "bg-[#161210] border-white/5 text-[#A39690] hover:text-white"
              }`}
            >
              Semua Menu
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id.toString())}
                className={`rounded-full px-5 py-2.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                  selectedCategory === cat.id.toString()
                    ? "bg-gradient-to-r from-[#D9A05B] to-[#8B5E3C] border-[#D9A05B] text-[#0C0908]"
                    : "bg-[#161210] border-white/5 text-[#A39690] hover:text-white"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Loading Skeletons */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-64 rounded-3xl bg-[#161210]/50 border border-white/5 animate-pulse" />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-[#161210]/20 rounded-3xl border border-white/5">
              <AlertCircle className="h-10 w-10 text-[#A39690] mx-auto mb-3 animate-bounce" />
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Menu Tidak Ditemukan</h4>
              <p className="text-xs text-[#A39690]">Silakan cari menu kopi lainnya.</p>
            </div>
          ) : (
            /* Products Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredProducts.map((p) => (
                <div 
                  key={p.id}
                  className="glassmorphic-card p-4 relative flex flex-col justify-between"
                >
                  <div>
                    {/* Badge */}
                    {p.badge && (
                      <span className="absolute top-4 left-4 z-10 rounded-full bg-[#8B5E3C] px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-widest text-white shadow-md">
                        {p.badge}
                      </span>
                    )}

                    {/* Image Cover */}
                    <div className="h-44 w-full rounded-2xl bg-[#0C0908] overflow-hidden mb-4 border border-white/5 relative">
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
                    <div>
                      <span className="block text-[9px] uppercase tracking-wider text-[#A39690] font-medium">Harga Mulai</span>
                      <span className="text-sm font-black text-[#D9A05B] font-outfit">Rp {numberFormat(p.base_price)}</span>
                    </div>
                    <button
                      onClick={() => openCustomizer(p)}
                      className="rounded-full bg-[#161210] hover:bg-[#1F1916] border border-[#D9A05B]/20 text-[#D9A05B] hover:text-white px-4 py-2.5 text-xs font-bold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1.5 hover:scale-102 shadow-inner"
                    >
                      <Plus className="h-3.5 w-3.5 stroke-[3]" /> Sesuaikan
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT SIDEBAR: Shopping Cart Drawer (Col Span 1) */}
        <div className="lg:col-span-1">
          <div className="glassmorphic rounded-3xl p-5 border border-white/5 sticky top-24">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#D9A05B]" />
                <h3 className="text-base font-extrabold text-white font-outfit uppercase tracking-wider">Keranjang Pesanan</h3>
              </div>
              <span className="rounded-full bg-[#8B5E3C]/20 px-2.5 py-0.5 text-xs font-bold text-[#D9A05B]">
                {cart.reduce((acc, c) => acc + c.quantity, 0)} Item
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center gap-3">
                <ShoppingBag className="h-10 w-10 text-[#A39690] stroke-[1.5]" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-0.5">Keranjang Kosong</h4>
                  <p className="text-[10px] text-[#A39690] max-w-[200px]">Silakan pilih racikan kopi nikmat kami di sebelah kiri.</p>
                </div>
                <button
                  onClick={() => setView("quiz")}
                  className="rounded-full border border-[#D9A05B]/20 hover:border-[#D9A05B] text-[10px] font-bold text-[#D9A05B] hover:text-white uppercase tracking-widest px-4 py-2 mt-2 transition-all cursor-pointer"
                >
                  Ikut Kuis Rekomendasi
                </button>
              </div>
            ) : (
              <div>
                {/* Cart Items List */}
                <div className="max-h-72 overflow-y-auto pr-1 flex flex-col gap-3 mb-6 scrollbar-thin scrollbar-thumb-white/5">
                  {cart.map((item, index) => (
                    <div 
                      key={index} 
                      className="rounded-2xl bg-[#161210]/95 border border-white/5 p-3 flex gap-3 justify-between items-start"
                    >
                      <div className="h-11 w-11 rounded-lg bg-[#0C0908] overflow-hidden shrink-0 border border-white/5">
                        <img
                          src={item.image ? `http://127.0.0.1:3030/storage/${item.image}` : "images/caramel_latte.jpg"}
                          alt={item.product_name}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=200";
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-white truncate font-outfit uppercase tracking-tight">{item.product_name}</h4>
                        <span className="block text-[9px] text-[#A39690] font-semibold mt-0.5">
                          {item.variant_name && `${item.variant_name} | `} Sugar: {item.sugar_level} | Ice: {item.ice_level}
                        </span>
                        {item.addons.length > 0 && (
                          <span className="block text-[8px] text-[#D9A05B] font-medium leading-none mt-1">
                            + Toppings: {item.addons.map((a) => a.name).join(", ")}
                          </span>
                        )}
                        <span className="block text-xs font-extrabold text-[#D9A05B] mt-2 font-outfit">
                          Rp {numberFormat(item.subtotal)}
                        </span>
                      </div>
                      <div className="flex flex-col items-end justify-between h-full gap-3">
                        <button
                          onClick={() => removeFromCart(index)}
                          className="text-[#A39690] hover:text-red-400 p-0.5 cursor-pointer transition-all"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                        <div className="flex items-center rounded-full bg-[#0C0908] border border-white/5 px-2 py-0.5">
                          <button
                            onClick={() => updateQuantity(index, item.quantity - 1)}
                            className="text-[#A39690] hover:text-white p-0.5 cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="mx-2 text-xs font-bold text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(index, item.quantity + 1)}
                            className="text-[#A39690] hover:text-white p-0.5 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Promo Code Input Block */}
                <form onSubmit={handleApplyCoupon} className="border-t border-white/5 pt-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Masukkan Kode Kupon"
                        disabled={!!promoCode}
                        className="w-full rounded-xl bg-[#0C0908] border border-white/5 px-4 py-2.5 pl-9 text-[10px] text-white focus:outline-none focus:border-[#D9A05B]/30 uppercase tracking-widest placeholder-[#A39690]/50"
                      />
                      <Ticket className="absolute left-3 top-3 h-3.5 w-3.5 text-[#A39690]" />
                    </div>
                    {promoCode ? (
                      <button
                        type="button"
                        onClick={removePromo}
                        className="rounded-xl bg-red-950/40 border border-red-500/20 px-3 py-2.5 text-[10px] font-bold text-red-400 uppercase tracking-widest cursor-pointer hover:bg-red-900/35 transition-all"
                      >
                        Batal
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={validatingCoupon}
                        className="rounded-xl bg-[#161210] border border-[#D9A05B]/20 hover:border-[#D9A05B]/40 px-3 py-2.5 text-[10px] font-bold text-[#D9A05B] uppercase tracking-widest cursor-pointer transition-all"
                      >
                        {validatingCoupon ? "..." : "Pakai"}
                      </button>
                    )}
                  </div>
                  {promoError && <p className="text-[10px] text-red-400 font-semibold mt-1.5 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{promoError}</p>}
                  {promoSuccess && <p className="text-[10px] text-emerald-400 font-semibold mt-1.5 flex items-center gap-1"><Check className="h-3 w-3" />{promoSuccess}</p>}
                </form>

                {/* Price Summary */}
                <div className="border-t border-white/5 pt-4 flex flex-col gap-2.5 text-xs text-[#A39690] mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-white font-semibold">Rp {numberFormat(cartSubtotal)}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Kupon ({promoCode})</span>
                      <span className="font-semibold">- Rp {numberFormat(cartDiscountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold text-white pt-2.5 border-t border-white/5">
                    <span>Total Pembayaran</span>
                    <span className="text-[#D9A05B] font-extrabold font-outfit">Rp {numberFormat(cartTotal)}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={() => setView("checkout")}
                  className="w-full rounded-full bg-gradient-to-r from-[#D9A05B] to-[#8B5E3C] py-3.5 text-xs font-extrabold text-[#0C0908] uppercase tracking-wider hover:opacity-95 shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102"
                >
                  Lanjut Ke Pembayaran <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CUSTOMIZATION OVERLAY MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl glassmorphic rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <h3 className="text-lg font-extrabold text-white font-outfit uppercase tracking-wider">Sesuaikan Kopi Anda</h3>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="rounded-full bg-[#161210] p-1.5 text-[#A39690] hover:text-white transition-all cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6 custom-scrollbar">
                
                {/* Product Snap Info */}
                <div className="flex gap-4 items-center">
                  <div className="h-16 w-16 rounded-xl bg-[#0C0908] overflow-hidden border border-white/5 shrink-0">
                    <img
                      src={selectedProduct.image ? `http://127.0.0.1:3030/storage/${selectedProduct.image}` : "images/caramel_latte.jpg"}
                      alt={selectedProduct.name}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=200";
                      }}
                    />
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-white font-outfit">{selectedProduct.name}</h4>
                    <p className="text-xs text-[#A39690] line-clamp-1">{selectedProduct.short_description}</p>
                  </div>
                </div>

                {/* 1. VARIANT SIZE OPTION (If has variants) */}
                {selectedProduct.variants && selectedProduct.variants.length > 0 && (
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Pilih Ukuran</h5>
                    <div className="grid grid-cols-3 gap-2.5">
                      {selectedProduct.variants.map((v: any) => {
                        const isSelected = selectedVariant?.id === v.id;
                        return (
                          <button
                            key={v.id}
                            onClick={() => setSelectedVariant(v)}
                            className={`rounded-xl py-3 border text-xs font-bold tracking-wider cursor-pointer uppercase transition-all flex flex-col items-center gap-1 ${
                              isSelected
                                ? "border-[#D9A05B] bg-[#8B5E3C]/10 text-white"
                                : "border-white/5 bg-[#161210] hover:bg-[#1F1916] text-[#A39690] hover:text-white"
                            }`}
                          >
                            <span>{v.name}</span>
                            <span className="text-[10px] text-[#D9A05B]">Rp {numberFormat(v.price)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 2. SUGAR LEVEL ADJUSTMENT (Pills) */}
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Tingkat Gula</h5>
                  <div className="grid grid-cols-4 gap-2">
                    {["No Sugar", "Less Sugar", "Normal", "Extra Sugar"].map((lvl) => {
                      const isSelected = sugarLevel === lvl;
                      return (
                        <button
                          key={lvl}
                          onClick={() => setSugarLevel(lvl)}
                          className={`rounded-xl py-2.5 border text-[10px] font-bold tracking-wider cursor-pointer uppercase transition-all ${
                            isSelected
                              ? "border-[#D9A05B] bg-[#8B5E3C]/10 text-white"
                              : "border-white/5 bg-[#161210] hover:bg-[#1F1916] text-[#A39690] hover:text-white"
                          }`}
                        >
                          {lvl}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. ICE LEVEL ADJUSTMENT (Pills) */}
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Tingkat Es</h5>
                  <div className="grid grid-cols-4 gap-2">
                    {["No Ice", "Less Ice", "Normal", "Extra Ice"].map((lvl) => {
                      const isSelected = iceLevel === lvl;
                      return (
                        <button
                          key={lvl}
                          onClick={() => setIceLevel(lvl)}
                          className={`rounded-xl py-2.5 border text-[10px] font-bold tracking-wider cursor-pointer uppercase transition-all ${
                            isSelected
                              ? "border-[#D9A05B] bg-[#8B5E3C]/10 text-white"
                              : "border-white/5 bg-[#161210] hover:bg-[#1F1916] text-[#A39690] hover:text-white"
                          }`}
                        >
                          {lvl}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. TOPPINGS & ADDONS CHECKBOXES */}
                {selectedProduct.addons && selectedProduct.addons.length > 0 && (
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Tambahan Topping (Addons)</h5>
                    <div className="flex flex-col gap-2.5">
                      {selectedProduct.addons.map((add: any) => {
                        const isSelected = selectedAddons.some((a) => a.id === add.id);
                        return (
                          <button
                            key={add.id}
                            onClick={() => handleToggleAddon(add)}
                            className={`w-full rounded-xl px-4 py-3 border text-left text-xs font-semibold flex items-center justify-between cursor-pointer transition-all ${
                              isSelected
                                ? "border-[#D9A05B] bg-[#8B5E3C]/10 text-white"
                                : "border-white/5 bg-[#161210] hover:bg-[#1F1916] text-[#A39690] hover:text-white"
                            }`}
                          >
                            <span className="font-semibold">{add.name}</span>
                            <div className="flex items-center gap-3">
                              <span className="text-[#D9A05B] font-bold">+ Rp {numberFormat(add.price)}</span>
                              <div className={`h-4.5 w-4.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                                isSelected ? "border-[#D9A05B] bg-[#D9A05B] text-[#0C0908]" : "border-white/10"
                              }`}>
                                {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 5. NOTES */}
                <div>
                  <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Catatan Tambahan</h5>
                  <textarea
                    rows={2}
                    value={itemNote}
                    onChange={(e) => setItemNote(e.target.value)}
                    placeholder="Contoh: Es dipisah, Espresso double shot, dll..."
                    className="w-full rounded-xl bg-[#0C0908] border border-white/5 p-3.5 text-xs text-white placeholder-[#A39690]/50 focus:outline-none focus:border-[#D9A05B]/30"
                  />
                </div>

              </div>

              {/* Modal Footer Controls */}
              <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between gap-4 bg-[#161210]/50">
                {/* Quantity */}
                <div className="flex items-center rounded-full bg-[#0C0908] border border-white/5 px-4 py-2 shrink-0">
                  <button
                    onClick={() => setItemQuantity(Math.max(1, itemQuantity - 1))}
                    className="text-[#A39690] hover:text-white p-1 cursor-pointer transition-all"
                  >
                    <Minus className="h-3.5 w-3.5 stroke-[2.5]" />
                  </button>
                  <span className="mx-4 text-sm font-extrabold text-white">{itemQuantity}</span>
                  <button
                    onClick={() => setItemQuantity(itemQuantity + 1)}
                    className="text-[#A39690] hover:text-white p-1 cursor-pointer transition-all"
                  >
                    <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                  </button>
                </div>

                {/* Submit button */}
                <button
                  onClick={handleAddToCartSubmit}
                  className="flex-1 rounded-full bg-gradient-to-r from-[#D9A05B] to-[#8B5E3C] py-3 px-6 text-xs font-extrabold text-[#0C0908] uppercase tracking-wider hover:opacity-95 shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102"
                >
                  <ShoppingBag className="h-4.5 w-4.5" /> Masukkan Keranjang (Rp {numberFormat(calculateCustomizedPrice() * itemQuantity)})
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

// Formatting Helper inside file
const numberFormat = (val: any) => {
  const num = parseFloat(val) || 0;
  return new Intl.NumberFormat("id-ID").format(num);
};
