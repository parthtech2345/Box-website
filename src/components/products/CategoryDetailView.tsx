"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Plus, Minus, ArrowRight, Package } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedWaveHeading from "@/components/ui/AnimatedWaveHeading";
import BannerEmployeeMascot from "@/components/common/BannerEmployeeMascot";
import { ProductCategoryData, ProductItem } from "@/data/productsData";

interface CategoryFAQ {
  id: string;
  q: string;
  a: string;
}

interface CategoryDetailViewProps {
  category: ProductCategoryData;
  products: ProductItem[];
  bannerImage: string;
  faqs: CategoryFAQ[];
}

export default function CategoryDetailView({
  category,
  products,
  bannerImage,
  faqs,
}: CategoryDetailViewProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const heroTextRef = useRef<HTMLDivElement | null>(null);
  const workerRef = useRef<HTMLDivElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const productsGridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (heroTextRef.current) {
        gsap.fromTo(
          heroTextRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }
        );
      }
      if (workerRef.current) {
        gsap.fromTo(
          workerRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, delay: 0.2, ease: "power2.out" }
        );
      }
      if (bubbleRef.current) {
        gsap.fromTo(
          bubbleRef.current,
          { opacity: 0, scale: 0.85, transformOrigin: "bottom left" },
          { opacity: 1, scale: 1, duration: 0.5, delay: 0.45, ease: "back.out(1.6)" }
        );
      }
      if (productsGridRef.current) {
        gsap.fromTo(
          productsGridRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: productsGridRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full bg-[#F5F2EB] text-[#202A2E]">
      {/* 1. CATEGORY HERO BANNER (Matching ProductCatalogView) */}
      <section className="relative w-full bg-[#202A2E] text-white overflow-hidden">
        <div className="relative w-full h-[340px] sm:h-[380px] lg:h-[420px]">
          <Image
            src="/Product/Kraft Packaging Showcase Banner.png"
            alt={`${category.title} - Aademo PACKAGING`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center pointer-events-none"
          />

          {/* Subtle Side Vignette Gradient for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#202A2E]/95 via-[#202A2E]/65 to-transparent w-full sm:w-1/2 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

          {/* Banner Hero Content: Headline & Breadcrumbs + Speaking Mascot */}
          <div className="absolute inset-0 flex flex-col justify-between py-6 sm:py-8 pointer-events-none">
            {/* Upper Area: Title & Breadcrumbs */}
            <div ref={heroTextRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pointer-events-auto">
              <div className="max-w-md">
                <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-1.5 drop-shadow-md">
                  {category.title}
                </h1>

                <nav className="flex items-center gap-2 text-xs sm:text-sm text-[#F5F2EB]/90" aria-label="Breadcrumb">
                  <Link href="/" className="hover:text-[#E97835] transition-colors drop-shadow-xs">
                    Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-[#D1B48C]" />
                  <Link href="/products" className="hover:text-[#E97835] transition-colors drop-shadow-xs">
                    Products
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-[#D1B48C]" />
                  <span className="text-[#D1B48C] font-semibold drop-shadow-xs">
                    {category.title}
                  </span>
                </nav>
              </div>
            </div>

            {/* Lower Area: Speaking Mascot with Category Message */}
            <BannerEmployeeMascot
              characterImage="/Product/character_qc_inspector.png"
              characterAlt={`Packaging Specialist - ${category.title}`}
              dialogueIcon="📦"
              dialogueTitle={category.title}
              dialogueSubtext="Engineered for strength & safe transit"
              characterWidthClass="w-[110px] sm:w-[130px] lg:w-[150px]"
              shadowWidthClass="w-20 sm:w-24 lg:w-28"
            />
          </div>
        </div>
      </section>

      {/* 2. CATEGORY OVERVIEW (IMAGE + DESCRIPTION) */}
      <section className="w-full bg-white py-12 sm:py-16 border-b border-[#E4DED3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#E4DED3] shadow-sm">
                <Image
                  src={category.image || bannerImage}
                  alt={category.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A65D32]/10 border border-[#A65D32]/20 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A65D32]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#A65D32]">
                  CATEGORY OVERVIEW
                </span>
              </div>
              <AnimatedWaveHeading
                as="h2"
                text={`About ${category.title}`}
                className="font-heading font-bold text-2xl sm:text-3xl text-[#202A2E] mb-4"
              />
              <p className="text-base text-[#62574D] leading-relaxed mb-6">
                {category.description ||
                  `Engineered ${category.title.toLowerCase()} manufactured with high-grade kraft paper and precision fluting for dependable industrial and commercial protection.`}
              </p>

              <Link
                href="/contact#inquiry-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#A65D32] text-white text-sm font-semibold hover:bg-[#8e4f2b] transition-colors shadow-sm"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS IN THIS CATEGORY */}
      <section className="w-full bg-[#F5F2EB] py-12 sm:py-16 border-b border-[#E4DED3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E4DED3]">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A65D32]/10 border border-[#A65D32]/20 mb-2.5">
                <Package className="w-3.5 h-3.5 text-[#A65D32]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#A65D32]">
                  {products.length} PRODUCTS AVAILABLE
                </span>
              </div>
              <AnimatedWaveHeading
                as="h2"
                text={`${category.title} Range`}
                className="font-heading font-bold text-2xl sm:text-3xl text-[#202A2E]"
              />
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-[#A65D32] hover:underline inline-flex items-center gap-1"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {products.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center border border-[#E4DED3]">
              <p className="text-[#62574D] text-base">
                No products listed in this category yet. Contact us for custom {category.title.toLowerCase()}.
              </p>
            </div>
          ) : (
            <div ref={productsGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group bg-white rounded-2xl border border-[#E4DED3] overflow-hidden shadow-xs hover:shadow-md hover:border-[#A65D32]/50 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#FAF7F2] overflow-hidden border-b border-[#E4DED3]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <h3 className="font-heading font-bold text-lg text-[#202A2E] group-hover:text-[#A65D32] transition-colors">
                      {product.name}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#A65D32] shrink-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. CATEGORY FAQS */}
      <section className="w-full bg-white py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A65D32]/10 border border-[#A65D32]/20 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A65D32]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#A65D32]">
                CATEGORY FAQS
              </span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#202A2E]">
              Questions About {category.title}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.id}
                  className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? "bg-[#FAF7F2] border-[#A65D32] shadow-xs"
                      : "bg-[#FAF7F2]/60 border-[#E4DED3] hover:border-[#A65D32]/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading font-bold text-base sm:text-lg text-[#202A2E]">
                      {faq.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                        isOpen
                          ? "bg-[#A65D32] text-white border-[#A65D32]"
                          : "bg-white text-[#202A2E] border-[#E4DED3]"
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#62574D] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
