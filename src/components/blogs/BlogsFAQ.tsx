"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import AnimatedWaveHeading from "@/components/ui/AnimatedWaveHeading";

interface BlogFAQItem {
  id: string;
  number: string;
  tag: string;
  q: string;
  a: string;
}

const BLOG_FAQS: BlogFAQItem[] = [
  {
    id: "blog-faq-1",
    number: "01",
    tag: "Topics Covered",
    q: "What topics do the AAVRIT PACKAGING blog articles cover?",
    a: "Our articles cover corrugated box engineering, 3-ply vs. 5-ply vs. 7-ply selection, paper GSM and ECT/BCT strength calculations, flute profiles, sustainable kraft packaging, and industry-specific shipping guides.",
  },
  {
    id: "blog-faq-2",
    number: "02",
    tag: "Technical Accuracy",
    q: "Who writes and reviews the technical packaging guides?",
    a: "Every guide is authored and reviewed by our in-house packaging engineers and quality assurance specialists, drawing from real-world manufacturing standards and testing protocols.",
  },
  {
    id: "blog-faq-3",
    number: "03",
    tag: "Using Guides",
    q: "Can I use these articles to choose the right box for my business?",
    a: "Yes. Our blogs are designed as practical decision-making resources—helping you estimate board strength, compare flute types, and reduce transit damage before requesting a custom quote.",
  },
  {
    id: "blog-faq-4",
    number: "04",
    tag: "Updates",
    q: "How often are new packaging insights and guides published?",
    a: "We regularly publish new articles covering emerging packaging standards, cost-optimization strategies, automation trends, and sustainability practices in corrugated manufacturing.",
  },
  {
    id: "blog-faq-5",
    number: "05",
    tag: "Custom Advice",
    q: "What if I have a specific packaging question not covered in the blog?",
    a: "You can reach out to our engineering team directly through the Contact page. Share your product dimensions, weight, and shipping conditions, and we will provide tailored recommendations.",
  },
];

export default function BlogsFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section
      id="blogs-faq"
      className="w-full bg-[#FFFFFF] py-14 sm:py-16 border-t border-[#E4DED3] relative overflow-hidden"
      aria-label="Blog Frequently Asked Questions"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 mb-10 sm:mb-12 border-b border-[#E4DED3]">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A65D32]/10 border border-[#A65D32]/20 mb-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A65D32]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#A65D32]">
                BLOGS & KNOWLEDGE BASE
              </span>
            </div>

            <AnimatedWaveHeading
              as="h2"
              text="Frequently Asked Questions"
              className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#202A2E] leading-tight block"
            />
          </div>

          <p className="text-xs sm:text-sm text-[#62574D] max-w-md leading-relaxed">
            Quick answers about our packaging articles, technical guides, and how to apply them to your corrugated box requirements.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {BLOG_FAQS.map((item, idx) => {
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
                  onClick={() => toggleFAQ(idx)}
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
