"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import AnimatedWaveHeading from "@/components/ui/AnimatedWaveHeading";

const CUSTOM_FAQS = [
  {
    id: "custom-faq-1",
    number: "01",
    q: "What is the minimum order quantity (MOQ) for custom-sized corrugated boxes?",
    a: "Our standard MOQ starts at 500 units per size for custom-printed or die-cut corrugated boxes, depending on box dimensions and board grade.",
  },
  {
    id: "custom-faq-2",
    number: "02",
    q: "How quickly can I receive a CAD prototype or physical sample?",
    a: "We provide 2D/3D CAD structural layouts within 24 hours and physical unprinted samples within 2–3 business days for fitment and drop testing.",
  },
  {
    id: "custom-faq-3",
    number: "03",
    q: "Which ply grade should I choose for my product weight?",
    a: "3-ply is ideal for lightweight retail and e-commerce items (up to 5 kg), 5-ply handles medium industrial loads (5–25 kg), and 7-ply is engineered for heavy machinery and export shipments.",
  },
  {
    id: "custom-faq-4",
    number: "04",
    q: "Do you support multi-color branding and custom internal partitions?",
    a: "Yes, we offer high-definition flexo and offset printing, custom die-cut inserts, and corrugated dividers tailored to protect fragile or multi-part products.",
  },
  {
    id: "custom-faq-5",
    number: "05",
    q: "What is the typical production and delivery lead time?",
    a: "Once artwork and sample specs are approved, bulk production and pan-India dispatch typically take 5–7 business days.",
  },
];

export default function CustomFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="custom-faq"
      className="w-full bg-[#FAF7F2] py-14 sm:py-14 border-b border-[#E4DED3] overflow-hidden"
      aria-label="Custom Packaging FAQs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header 2-Column Split */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-12 border-b border-[#E4DED3]">
          <div className="min-w-0">
            <div className="block mb-3.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A65D32]/10 border border-[#A65D32]/25">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A65D32]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#A65D32]">
                  CUSTOM PACKAGING FAQS
                </span>
              </div>
            </div>

            <AnimatedWaveHeading
              as="h2"
              text="Frequently Asked Questions"
              className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl lg:whitespace-nowrap text-[#202A2E] leading-[1.1] tracking-tight block"
            />
          </div>

          <div className="min-w-0 lg:border-l-2 lg:border-[#D1B48C]/60 lg:pl-6 pb-1">
            <p className="text-sm sm:text-base text-[#62574D] font-normal leading-relaxed lg:whitespace-nowrap">
              Quick answers on custom sizing, sampling, printing, and lead times.
            </p>
          </div>
        </div>

        {/* 5 FAQs Accordion */}
        <div className="max-w-4xl mx-auto space-y-4">
          {CUSTOM_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.id}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white border-[#A65D32] shadow-sm ring-1 ring-[#A65D32]/20"
                    : "bg-white/70 border-[#E4DED3] hover:border-[#A65D32]/50 hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4 sm:gap-5 flex-1 pr-2">
                    <span
                      className={`text-xs sm:text-sm font-bold font-mono transition-colors ${
                        isOpen ? "text-[#A65D32]" : "text-[#62574D]/60"
                      }`}
                    >
                      {faq.number}
                    </span>
                    <span className="font-heading font-bold text-base sm:text-lg text-[#202A2E] leading-snug">
                      {faq.q}
                    </span>
                  </div>

                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                      isOpen
                        ? "bg-[#A65D32] text-white border-[#A65D32] rotate-180 scale-105 shadow-sm"
                        : "bg-[#FAF7F2] text-[#202A2E] border-[#E4DED3] hover:border-[#A65D32]"
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pl-14 sm:pl-16 text-sm sm:text-base text-[#62574D] leading-relaxed">
                      {faq.a}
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
