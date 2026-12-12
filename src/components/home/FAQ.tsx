"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight, HelpCircle, MessageSquare } from "lucide-react";
import AnimatedWaveHeading from "@/components/ui/AnimatedWaveHeading";

interface FAQItem {
  id: string;
  number: string;
  q: string;
  a: string;
  tag: string;
}

const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    number: "01",
    tag: "Board Basics",
    q: "What is a corrugated box and how is it constructed?",
    a: "A corrugated box is made of wavy arched paper (fluting) sandwiched between flat kraft paper liners. This arched structure creates air cushions that provide high stacking strength and impact protection during shipping.",
  },
  {
    id: "faq-2",
    number: "02",
    tag: "Ply Selection",
    q: "What is the difference between 3-ply, 5-ply, and 7-ply boxes?",
    a: "3-ply (Single Wall) has 1 fluted layer for lightweight goods and e-commerce. 5-ply (Double Wall) has 2 fluted layers for master shipping and appliances. 7-ply (Triple Wall) has 3 fluted layers for heavy industrial machinery and export freight.",
  },
  {
    id: "faq-3",
    number: "03",
    tag: "Customization",
    q: "Can boxes be customized in exact dimensions and printing?",
    a: "Yes. All boxes can be manufactured to your exact internal size (Length × Width × Height) to avoid wasted space. We also offer multi-colour brand printing, barcodes, and custom artwork on kraft or white liners.",
  },
  {
    id: "faq-4",
    number: "04",
    tag: "Flute Engineering",
    q: "Which flute profile is suitable for my specific packaging needs?",
    a: "B-Flute (~3mm) is best for puncture resistance and sharp printing. C-Flute (~4mm) delivers maximum vertical stacking strength for warehouse storage. BC Double Wall combines both for heavy-duty protection.",
  },
  {
    id: "faq-5",
    number: "05",
    tag: "Quotations & Orders",
    q: "How do I request a technical consultation or production quote?",
    a: "Simply share your box dimensions, product weight, ply choice, and estimated quantity via our online form or phone. Our engineering desk will recommend the optimal paper GSM and share a detailed quotation within 24 hours.",
  },
];

export default function FAQ({ data }: { data?: any } = {}) {
  const faqsList: FAQItem[] = data?.faqs && data.faqs.length > 0 ? data.faqs : FAQS;
  const badgeText = data?.badge || "KNOWLEDGE BASE";
  const titleText = data?.title || "Frequently Asked Questions";
  const subtitleText = data?.subtitle || data?.description || "Clear, practical answers about board strength, fluting, and custom orders.";

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="w-full bg-[#FFFFFF] py-14 sm:py-14 lg:py-14 border-b border-[#E4DED3] relative overflow-hidden"
      aria-label="Frequently Asked Questions"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* =========================================================================
            1. SECTION HEADER (Matching 2-Column Split Theme)
        ========================================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 mb-12 sm:mb-16 border-b border-[#E4DED3]">
          {/* Left Column: Eyebrow + Main Big Headline */}
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A65D32]/10 border border-[#A65D32]/20 mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A65D32]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#A65D32]">
                {badgeText}
              </span>
            </div>

            <AnimatedWaveHeading
              as="h2"
              text="Frequently Asked Questions"
              className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl lg:whitespace-nowrap text-[#202A2E] leading-[1.1] tracking-tight"
            />
          </div>

          {/* Right Column: Context Description with Accent Border */}
          <div className="min-w-0 lg:border-l-2 lg:border-[#D1B48C]/60 lg:pl-6 pb-1">
            <p className="text-sm sm:text-base text-[#62574D] font-normal leading-relaxed lg:whitespace-nowrap">
              Quick answers on MOQ, custom sizing, ply selection, and delivery.
            </p>
          </div>
        </div>

        {/* =========================================================================
            2. INTERACTIVE ANIMATED ACCORDION LIST (5 Technical Questions)
        ========================================================================= */}
        <div className="max-w-4xl mx-auto space-y-4 mb-14">
          {faqsList.filter((faq: any) => faq.id !== "item-1796996591365").slice(0, 5).map((faq, idx) => {
            const isOpen = openIdx === idx;

            return (
              <div
                key={faq.id}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${isOpen
                  ? "bg-[#FAF7F2] border-[#A65D32] shadow-sm ring-1 ring-[#A65D32]/20"
                  : "bg-[#FAF7F2]/60 border-[#E4DED3] hover:border-[#A65D32]/50 hover:bg-[#FAF7F2]"
                  }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4 sm:gap-5 flex-1 pr-2">
                    <span
                      className={`text-xs sm:text-sm font-bold font-mono transition-colors ${isOpen ? "text-[#A65D32]" : "text-[#62574D]/60"
                        }`}
                    >
                      {faq.number}
                    </span>

                    <span className="font-heading font-bold text-base sm:text-lg lg:text-xl text-[#202A2E] leading-snug">
                      {faq.q}
                    </span>
                  </div>

                  {/* Animated Plus / Minus Toggle Button */}
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${isOpen
                      ? "bg-[#A65D32] text-white border-[#A65D32] rotate-180 scale-105 shadow-sm"
                      : "bg-white text-[#202A2E] border-[#E4DED3] hover:border-[#A65D32]"
                      }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Animated Dropdown Answer Container */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-6 sm:px-6 sm:pb-7 pt-4 text-sm sm:text-base text-[#62574D] leading-relaxed border-t border-[#E4DED3]/60">
                      <div className="pl-7 sm:pl-9">
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
