"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const PRODUCT_FAQS = [
  {
    id: "prod-faq-1",
    number: "01",
    tag: "Ply & Strength",
    q: "How do I choose between 3-ply, 5-ply, and 7-ply corrugated boxes?",
    a: "3-ply (Single Wall) is ideal for lightweight e-commerce and retail items up to 10–15 kg. 5-ply (Double Wall) suits heavier master cartons, appliances, and fragile goods. 7-ply (Triple Wall) is engineered for heavy industrial machinery and export freight.",
  },
  {
    id: "prod-faq-2",
    number: "02",
    tag: "Custom Sizing",
    q: "Can I order corrugated boxes in custom dimensions and GSM?",
    a: "Yes. Every box can be manufactured to your exact internal dimensions (Length × Width × Height) and tailored paper GSM combinations to optimize stacking strength and reduce shipping volume.",
  },
  {
    id: "prod-faq-3",
    number: "03",
    tag: "Printing & Branding",
    q: "What printing options are available on your packaging products?",
    a: "We offer high-definition flexographic printing, multi-color brand logos, handling icons, barcodes, and custom artwork on both natural kraft and white-top liners.",
  },
  {
    id: "prod-faq-4",
    number: "04",
    tag: "Minimum Order",
    q: "What is the minimum order quantity (MOQ) for custom boxes?",
    a: "MOQ depends on box dimensions, ply configuration, and printing complexity. Share your required specs via our Contact page and our team will provide flexible batch options and tiered pricing.",
  },
  {
    id: "prod-faq-5",
    number: "05",
    tag: "Quality Testing",
    q: "Are your corrugated boxes tested for compression and moisture?",
    a: "Yes. All production batches undergo Edge Crush Test (ECT), Box Compression Test (BCT), Bursting Strength, and cobb moisture-resistance checks to ensure consistent transit durability.",
  },
];

export default function ProductFAQs() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="product-faqs"
      className="w-full bg-[#FFFFFF] py-14 sm:py-16 border-t border-[#E4DED3]"
      aria-label="Product Frequently Asked Questions"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 mb-10 border-b border-[#E4DED3]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A65D32]/10 border border-[#A65D32]/20 mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A65D32]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#A65D32]">
                PRODUCT KNOWLEDGE BASE
              </span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#202A2E] leading-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#62574D] max-w-md leading-relaxed">
            Common questions about our corrugated box categories, custom sizing, printing, and quality testing.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {PRODUCT_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-[#FAF7F2] border-[#D1B48C] shadow-xs"
                    : "bg-white border-[#E4DED3] hover:border-[#D1B48C]/80"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0">
                    <span className="text-xs font-mono font-bold text-[#A65D32] shrink-0 mt-0.5 sm:mt-0">
                      {item.number}
                    </span>
                    <div className="min-w-0">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#8C7A6B] mb-1">
                        {item.tag}
                      </span>
                      <h3 className="font-heading font-bold text-sm sm:text-base lg:text-lg text-[#202A2E] leading-snug">
                        {item.q}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen
                        ? "bg-[#A65D32] border-[#A65D32] text-white"
                        : "bg-[#FAF7F2] border-[#E4DED3] text-[#493629]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pl-12 sm:pl-14">
                    <p className="text-xs sm:text-sm text-[#62574D] leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
