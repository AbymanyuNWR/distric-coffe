"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { Coffee, ChevronRight, RotateCcw, ShoppingBag, Sparkles, Check, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const QuizView: React.FC = () => {
  const { apiBaseUrl, addToCart, setView } = useApp();
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [calculating, setCalculating] = useState(false);
  const [quizResult, setQuizResult] = useState<any | null>(null);

  // Fetch quiz questions
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await fetch(`${apiBaseUrl}/quiz/questions`);
        const data = await res.json();
        if (data.success) {
          setQuestions(data.data);
        }
      } catch (e) {
        console.error("Failed to fetch questions", e);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [apiBaseUrl]);

  const handleSelectOption = (optionId: number) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = optionId;
    setAnswers(newAnswers);

    // Auto advance after slight delay
    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        submitQuiz(newAnswers);
      }
    }, 300);
  };

  const submitQuiz = async (finalAnswers: number[]) => {
    setCalculating(true);
    try {
      const res = await fetch(`${apiBaseUrl}/quiz/calculate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ option_ids: finalAnswers }),
      });
      const data = await res.json();
      if (data.success) {
        setQuizResult(data.result);
        // Trigger celebratory premium confetti!
        try {
          const canvasConfetti = await import("canvas-confetti");
          const confettiFn = canvasConfetti.default || canvasConfetti;
          if (typeof confettiFn === "function") {
            confettiFn({
              particleCount: 150,
              spread: 80,
              origin: { y: 0.6 },
              colors: ["#D9A05B", "#8B5E3C", "#F4E8D7"],
            });
          }
        } catch (confettiErr) {
          console.error("Failed to load confetti", confettiErr);
        }
      }
    } catch (e) {
      console.error("Failed to calculate quiz", e);
    } finally {
      setCalculating(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setQuizResult(null);
  };

  const handleAddRecommendation = () => {
    if (!quizResult?.product) return;
    const p = quizResult.product;
    
    // Auto-select first variant if available
    const hasVariants = p.variants && p.variants.length > 0;
    const variantId = hasVariants ? p.variants[0].id : null;
    const variantName = hasVariants ? p.variants[0].name : null;
    const price = hasVariants ? parseFloat(p.variants[0].price) : parseFloat(p.base_price);

    addToCart({
      product_id: p.id,
      product_name: p.name,
      image: p.image || "images/caramel_latte.jpg",
      variant_id: variantId,
      variant_name: variantName,
      sugar_level: "Normal",
      ice_level: "Normal",
      quantity: 1,
      price: price,
      note: "Rekomendasi dari Kuis",
      addon_ids: [],
      addons: [],
    });

    setView("menu"); // switch to menu to see the cart populated
  };

  if (loading) {
    return (
      <div className="flex min-h-[500px] flex-col items-center justify-center gap-4 text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#D9A05B] border-t-transparent"></div>
        <p className="text-sm text-[#A39690]">Menyiapkan racikan kuis kopi...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="flex min-h-[500px] flex-col items-center justify-center gap-4 text-center">
        <p className="text-sm text-red-400">Pertanyaan kuis belum diisi oleh admin.</p>
        <button onClick={() => setView("home")} className="rounded-full bg-[#161210] border border-white/10 px-6 py-2 text-xs font-bold text-white uppercase tracking-wider">Kembali</button>
      </div>
    );
  }

  const currentQuestion = questions[currentStep];
  const progressPercent = ((currentStep + 1) / questions.length) * 100;

  return (
    <section className="mx-auto max-w-2xl px-4 py-12 md:py-24">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#8B5E3C]/10 border border-[#D9A05B]/10 px-3 py-1 text-[10px] font-bold text-[#D9A05B] uppercase tracking-widest mb-3">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          Temukan Karakter Kopimu
        </div>
        <h2 className="text-3xl font-extrabold text-white font-outfit">Personalized Match</h2>
        <p className="text-xs text-[#A39690] mt-2 max-w-md mx-auto">
          Jawab kuis interaktif 5 langkah ini untuk menemukan racikan kopi Distric Coffe yang paling sesuai dengan kepribadian dan mood Anda hari ini.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!quizResult ? (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glassmorphic rounded-3xl p-6 md:p-10"
          >
            {calculating ? (
              <div className="flex flex-col items-center justify-center py-16 gap-6 text-center">
                <Coffee className="h-14 w-14 text-[#D9A05B] animate-bounce" />
                <div>
                  <h3 className="text-lg font-bold text-white font-outfit mb-1">Menganalisis Jawaban Anda</h3>
                  <p className="text-xs text-[#A39690]">Barista digital kami sedang meracik menu rekomendasi yang paling cocok...</p>
                </div>
              </div>
            ) : (
              <div>
                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="flex items-center justify-between text-[10px] text-[#A39690] uppercase tracking-wider font-semibold mb-2">
                    <span>Langkah {currentStep + 1} dari {questions.length}</span>
                    <span>{Math.round(progressPercent)}% Selesai</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.3 }}
                      className="h-full bg-gradient-to-r from-[#D9A05B] to-[#8B5E3C]"
                    />
                  </div>
                </div>

                {/* Question */}
                <h3 className="text-xl font-bold text-white leading-relaxed font-outfit mb-6">
                  {currentQuestion.question}
                </h3>

                {/* Options List */}
                <div className="flex flex-col gap-3">
                  {currentQuestion.options.map((opt: any) => {
                    const isSelected = answers[currentStep] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectOption(opt.id)}
                        className={`w-full text-left rounded-2xl px-5 py-4 border text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center justify-between group ${
                          isSelected
                            ? "border-[#D9A05B] bg-[#8B5E3C]/10 text-white shadow-lg"
                            : "border-white/5 bg-[#161210] hover:bg-[#1F1916] text-[#A39690] hover:text-white"
                        }`}
                      >
                        <span>{opt.option_text}</span>
                        <div className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                          isSelected ? "border-[#D9A05B] bg-[#D9A05B] text-[#0C0908]" : "border-white/10 group-hover:border-white/20"
                        }`}>
                          {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Back / Navigation button */}
                {currentStep > 0 && (
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="flex items-center gap-1 text-[10px] font-bold text-[#A39690] hover:text-white uppercase tracking-widest mt-6 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Kembali ke pertanyaan sebelumnya
                  </button>
                )}
              </div>
            )}
          </motion.div>
        ) : (
          /* High-Fidelity Result Reveal Card */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", damping: 15 }}
            className="glassmorphic rounded-3xl p-6 md:p-10 border border-[#D9A05B]/20 shadow-2xl relative overflow-hidden"
          >
            {/* Background glowing gradients */}
            <div className="absolute -top-1/4 -right-1/4 h-60 w-60 rounded-full bg-[#8B5E3C]/15 blur-3xl" />
            <div className="absolute -bottom-1/4 -left-1/4 h-60 w-60 rounded-full bg-[#D9A05B]/10 blur-3xl" />

            <div className="text-center relative z-10 flex flex-col items-center">
              
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#D9A05B] to-[#8B5E3C] shadow-lg mb-6 animate-pulse">
                <Sparkles className="h-8 w-8 text-[#0C0908]" />
              </div>

              <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#D9A05B] mb-1">
                Karakter Kopimu Adalah
              </span>
              <h3 className="text-2xl font-extrabold text-white font-outfit leading-tight px-4 mb-4">
                {quizResult.title}
              </h3>

              <p className="text-xs text-[#A39690] leading-relaxed max-w-md mb-8">
                {quizResult.description}
              </p>

              {/* Recommended Product Card Section */}
              {quizResult.product && (
                <div className="w-full max-w-sm rounded-2xl bg-[#161210]/95 border border-white/5 p-4 flex items-center gap-4 mb-8 shadow-inner hover:border-white/10 transition-all text-left">
                  <div className="h-16 w-16 rounded-xl bg-[#0C0908] overflow-hidden shrink-0 border border-white/5 relative">
                    <img
                      src={quizResult.product.image ? `http://127.0.0.1:3030/storage/${quizResult.product.image}` : "images/caramel_latte.jpg"}
                      alt={quizResult.product.name}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=300";
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    {quizResult.product.badge && (
                      <span className="inline-block rounded-full bg-[#8B5E3C]/20 border border-[#D9A05B]/10 px-2 py-0.5 text-[8px] font-bold text-[#D9A05B] uppercase tracking-wider mb-1">
                        {quizResult.product.badge}
                      </span>
                    )}
                    <h4 className="text-xs font-bold text-white truncate font-outfit">{quizResult.product.name}</h4>
                    <p className="text-[10px] text-[#A39690] truncate mt-0.5">{quizResult.product.short_description}</p>
                    <span className="block text-xs font-extrabold text-[#D9A05B] mt-1.5 font-outfit">
                      Rp {numberFormat(quizResult.product.base_price)}
                    </span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md">
                <button
                  onClick={handleAddRecommendation}
                  className="w-full rounded-full bg-gradient-to-r from-[#D9A05B] to-[#8B5E3C] py-3 text-xs font-extrabold text-[#0C0908] uppercase tracking-wider hover:opacity-95 shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102"
                >
                  <ShoppingBag className="h-4 w-4" /> Tambah & Pesan Sekarang
                </button>
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto rounded-full bg-[#161210] hover:bg-[#1F1916] border border-white/5 py-3 px-6 text-xs font-bold text-[#A39690] hover:text-white uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                >
                  <RotateCcw className="h-4 w-4" /> Ulangi Kuis
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// Simple helper inside file
const numberFormat = (val: any) => {
  const num = parseFloat(val) || 0;
  return new Intl.NumberFormat("id-ID").format(num);
};
