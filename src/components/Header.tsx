"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { MAIN_CATEGORIES } from "@/data/productsData";

export default function Header() {
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHomepage && !isScrolled;

  return (
    <header
      className={`w-full z-50 transition-all duration-300 ${
        isTransparent
          ? "absolute top-0 left-0 bg-transparent"
          : "sticky top-0 bg-[#FFFFFF] shadow-sm border-b border-[#E4DED3]"
      }`}
    >
      {/* 1. Top Information Strip */}
      <div
        className={`text-xs py-2 px-4 transition-colors duration-300 ${
          isTransparent
            ? "bg-black/40 backdrop-blur-xs text-[#F5F2EB]/90 border-b border-white/10"
            : "bg-[#000000] text-[#F5F2EB] border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5">
          {/* Left Side: Phone & Email */}
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <a
              href="tel:+910000000000"
              className="flex items-center gap-1.5 hover:text-[#E97835] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E97835]" />
              <span className="font-semibold text-white">+91 0000000000</span>
            </a>
            <span className="text-[#D1B48C]/40">•</span>
            <a
              href="mailto:inqueryour@gamil.com"
              className="flex items-center gap-1.5 hover:text-[#E97835] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#E97835]" />
              <span className="text-white/90">inqueryour@gamil.com</span>
            </a>
          </div>

          {/* Right Side: Factory Address */}
          <a
            href="https://maps.google.com/?q=Put+your+location"
            target="_blank"
            rel="noopener noreferrer"
            title="Open in Google Maps"
            className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors text-[11px] sm:text-xs cursor-pointer group"
          >
            <MapPin className="w-3.5 h-3.5 text-[#D1B48C] group-hover:text-[#E97835] transition-colors" />
            <span className="group-hover:text-[#E97835] transition-colors">
              Put your location
            </span>
          </a>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isTransparent
            ? "bg-transparent py-4 text-white"
            : "bg-[#FFFFFF] py-3.5 text-[#202A2E]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Official Aademo PACKAGING Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <svg
              viewBox="0 0 44 44"
              className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 transition-transform duration-200 group-hover:scale-105"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Isometric 3D Box */}
              <polygon
                points="22,3 39,12.5 39,31.5 22,41 5,31.5 5,12.5"
                fill={isTransparent ? "#FFFFFF" : "#202A2E"}
                fillOpacity={isTransparent ? "0.12" : "1"}
                stroke={isTransparent ? "#FFFFFF" : "#202A2E"}
                strokeWidth="1.5"
              />
              {/* Top Face Highlight */}
              <polygon
                points="22,3 39,12.5 22,22 5,12.5"
                fill="#E97835"
                fillOpacity="0.18"
              />
              {/* Crisp Stylized 'A' Monogram */}
              <path
                d="M22 11L13.5 32H18L19.8 27H24.2L26 32H30.5L22 11ZM20.8 23.5L22 19.5L23.2 23.5H20.8Z"
                fill="#E97835"
              />
            </svg>
            <div className="flex flex-col leading-none">
              <span
                className={`font-heading font-extrabold text-xl sm:text-2xl tracking-tight transition-colors ${
                  isTransparent ? "text-white" : "text-[#202A2E]"
                }`}
              >
                Aademo
              </span>
              <span
                className={`text-[9px] sm:text-[10px] font-bold tracking-[0.28em] uppercase mt-0.5 ${
                  isTransparent ? "text-[#D1B48C]" : "text-[#A65D32]"
                }`}
              >
                PACKAGING
              </span>
            </div>
          </Link>

          {/* Center Navigation Links: Clean, Spaced, Uppercase tracking like reference */}
          <div
            className={`hidden lg:flex items-center gap-8 xl:gap-10 text-[13px] font-bold tracking-wider uppercase transition-colors duration-300 ${
              isTransparent ? "text-white" : "text-[#202A2E]"
            }`}
          >
            <Link
              href="/about"
              className={`h-10 inline-flex items-center hover:text-[#E97835] transition-colors relative ${
                pathname === "/about" ? "text-[#E97835]" : ""
              }`}
            >
              <span>About Us</span>
              {pathname === "/about" && (
                <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#E97835] rounded-full" />
              )}
            </Link>

            {/* Products Dropdown Trigger */}
            <div
              className="relative group h-10 flex items-center"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <Link
                href="/products"
                className={`h-10 inline-flex items-center gap-1 hover:text-[#E97835] transition-colors cursor-pointer relative ${
                  pathname.startsWith("/products") ? "text-[#E97835]" : ""
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    productsOpen ? "rotate-180 text-[#E97835]" : ""
                  }`}
                />
                {pathname.startsWith("/products") && (
                  <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#E97835] rounded-full" />
                )}
              </Link>

              {/* Attractive 2-Column Category Thumbnail Cards Dropdown */}
              <div
                className={`absolute top-full -left-6 w-[520px] bg-white text-[#202A2E] rounded-2xl shadow-2xl border border-[#E4DED3] overflow-hidden transition-all duration-200 origin-top z-50 ${
                  productsOpen
                    ? "opacity-100 scale-100 visible"
                    : "opacity-0 scale-95 invisible pointer-events-none"
                }`}
              >
                <div className="h-1 w-full bg-gradient-to-r from-[#A65D32] via-[#E97835] to-[#D1B48C]" />

                <div className="p-4">
                  {/* Eyebrow Label */}
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#A65D32] mb-3 px-1 text-center">
                    Our Categories
                  </div>

                  {/* 2 Columns of Category Thumbnail Cards */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {MAIN_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/products/category/${cat.id}`}
                        onClick={() => setProductsOpen(false)}
                        className="group/cat flex items-center gap-3 p-2 rounded-xl bg-[#FAF7F2]/70 hover:bg-[#FAF7F2] border border-transparent hover:border-[#D1B48C] transition-all duration-200"
                      >
                        <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-white border border-[#E4DED3] shrink-0">
                          <img
                            src={cat.image}
                            alt={cat.title}
                            className="w-full h-full object-cover group-hover/cat:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-xs font-bold text-[#202A2E] group-hover/cat:text-[#A65D32] transition-colors block truncate normal-case tracking-normal">
                            {cat.title}
                          </span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#A65D32] opacity-0 -translate-x-1 group-hover/cat:opacity-100 group-hover/cat:translate-x-0 transition-all shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Bottom View All Link */}
                <div className="py-3 bg-[#FAF7F2] border-t border-[#E4DED3]/70 flex items-center justify-center px-4">
                  <Link
                    href="/products"
                    onClick={() => setProductsOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A65D32] hover:text-[#493629] transition-colors group/viewall normal-case tracking-normal"
                  >
                    <span>View All Products</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/viewall:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Custom Packaging Link */}
            <Link
              href="/custom-packaging"
              className={`h-10 inline-flex items-center hover:text-[#E97835] transition-colors relative ${
                pathname === "/custom-packaging" ? "text-[#E97835]" : ""
              }`}
            >
              <span>Custom Packaging</span>
              {pathname === "/custom-packaging" && (
                <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#E97835] rounded-full" />
              )}
            </Link>

            {/* Industries Link */}
            <Link
              href="/industries"
              className={`h-10 inline-flex items-center hover:text-[#E97835] transition-colors relative ${
                pathname.startsWith("/industries") ? "text-[#E97835]" : ""
              }`}
            >
              <span>Industries</span>
              {pathname.startsWith("/industries") && (
                <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#E97835] rounded-full" />
              )}
            </Link>

            {/* Blogs Link */}
            <Link
              href="/blogs"
              className={`h-10 inline-flex items-center hover:text-[#E97835] transition-colors relative ${
                pathname.startsWith("/blogs") ? "text-[#E97835]" : ""
              }`}
            >
              <span>Blogs</span>
              {pathname.startsWith("/blogs") && (
                <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#E97835] rounded-full" />
              )}
            </Link>

            {/* Contact Us Link */}
            <Link
              href="/contact"
              className={`h-10 inline-flex items-center hover:text-[#E97835] transition-colors relative ${
                pathname === "/contact" ? "text-[#E97835]" : ""
              }`}
            >
              <span>Contact Us</span>
              {pathname === "/contact" && (
                <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#E97835] rounded-full" />
              )}
            </Link>
          </div>

          {/* Right Action: Request a Quote CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            {/* Rounded Pill CTA Button */}
            <Link
              href="/contact#inquiry-form"
              onClick={(e) => {
                if (typeof window !== "undefined" && window.location.pathname === "/contact") {
                  const el = document.getElementById("inquiry-form");
                  if (el) {
                    e.preventDefault();
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }
              }}
              className="h-10 inline-flex items-center justify-center gap-2 px-6 bg-[#E97835] hover:bg-[#d46927] text-white text-xs font-bold tracking-wider uppercase rounded-full shadow-sm hover:shadow-md transition-all duration-200 active:scale-[0.98]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center ml-auto">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                isTransparent ? "text-white hover:bg-white/10" : "text-[#202A2E] hover:bg-black/5"
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white text-[#202A2E] border-t border-[#E4DED3] px-4 pt-3 pb-6 space-y-3 shadow-xl max-h-[85vh] overflow-y-auto">
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-bold uppercase tracking-wider text-[#202A2E] hover:text-[#E97835]"
            >
              About Us
            </Link>

            {/* Mobile Products Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className="w-full flex items-center justify-between py-2 text-sm font-bold uppercase tracking-wider text-[#202A2E] hover:text-[#E97835]"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileProductsOpen ? "rotate-180 text-[#E97835]" : ""
                  }`}
                />
              </button>

              {mobileProductsOpen && (
                <div className="pl-3 py-1 space-y-1.5 border-l-2 border-[#E97835]/30 ml-1 mt-1">
                  <Link
                    href="/products"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 text-xs font-bold text-[#E97835]"
                  >
                    All Products →
                  </Link>
                  {MAIN_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/products/category/${cat.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1 text-xs text-[#62574D] hover:text-[#202A2E]"
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Custom Packaging */}
            <Link
              href="/custom-packaging"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-bold uppercase tracking-wider text-[#202A2E] hover:text-[#E97835]"
            >
              Custom Packaging
            </Link>

            <Link
              href="/industries"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-bold uppercase tracking-wider text-[#202A2E] hover:text-[#E97835]"
            >
              Industries
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 text-sm font-bold uppercase tracking-wider hover:text-[#E97835] ${
                pathname === "/contact" ? "text-[#E97835]" : "text-[#202A2E]"
              }`}
            >
              Contact Us
            </Link>

            <Link
              href="/blogs"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 text-sm font-bold uppercase tracking-wider hover:text-[#E97835] ${
                pathname.startsWith("/blogs") ? "text-[#E97835]" : "text-[#202A2E]"
              }`}
            >
              Blogs
            </Link>

            <div className="pt-2">
              <Link
                href="/contact#inquiry-form"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center py-2.5 bg-[#E97835] hover:bg-[#d46927] text-white font-bold text-xs uppercase tracking-wider rounded-full shadow-sm"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
