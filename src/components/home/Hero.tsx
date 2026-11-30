"use client";

import React, { useState, useEffect, useRef } from "react";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TOTAL_FRAMES = 120;

export interface HeroProps {
  data?: {
    mediaType?: "video" | "image";
    videoMode?: "frames" | "video-url";
    videoUrl?: string;
    imageUrl?: string;
    title?: string;
    subtitle?: string;
    primaryButtonText?: string;
    primaryButtonLink?: string;
    secondaryButtonText?: string;
    secondaryButtonLink?: string;
  };
}

export default function Hero({ data }: HeroProps = {}) {
  const isImageMode = data?.mediaType === "image";
  const isCustomVideo = data?.mediaType === "video" && data?.videoMode === "video-url" && !!data?.videoUrl;
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  // Track window scroll for parallax depth when About section overlaps
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY <= window.innerHeight * 1.5) {
        setScrollY(window.scrollY);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animation & Frame tracking state
  const progressRef = useRef(0); // 0.0 to 1.0
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  // Preload all 120 frames into memory
  useEffect(() => {
    let loaded = 0;
    const imgs: HTMLImageElement[] = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new window.Image();
      const numStr = i.toString().padStart(3, "0");
      img.src = `/home/hero-frames/frame_${numStr}.jpg`;
      img.onload = () => {
        loaded++;
        if (loaded >= 10 && !imagesLoaded) {
          setImagesLoaded(true);
        }
      };
      imgs.push(img);
    }
    imagesRef.current = imgs;
  }, [imagesLoaded]);

  // Frame drawing function - full width & height cover
  const drawFrame = (frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[frameIdx];
    if (img && img.complete) {
      const cw = canvas.width;
      const ch = canvas.height;
      const imgRatio = 16 / 9;
      const canvasRatio = cw / ch;

      let drawW = cw;
      let drawH = ch;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawH = cw / imgRatio;
        offsetY = (ch - drawH) / 2;
      } else {
        drawW = ch * imgRatio;
        offsetX = (cw - drawW) / 2;
      }

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    }
  };

  // Silky smooth 60fps lerp animation loop
  useEffect(() => {
    const renderLoop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.11;
        const frameToDraw = Math.min(
          Math.max(Math.round(currentFrameRef.current), 0),
          TOTAL_FRAMES - 1
        );
        drawFrame(frameToDraw);
      } else {
        currentFrameRef.current = targetFrameRef.current;
        drawFrame(Math.round(currentFrameRef.current));
      }
      rafIdRef.current = requestAnimationFrame(renderLoop);
    };

    rafIdRef.current = requestAnimationFrame(renderLoop);
    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [imagesLoaded]);

  // Canvas resize synchronization
  useEffect(() => {
    const updateSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const parent = canvas.parentElement;
      if (!parent) return;

      canvas.width = parent.clientWidth * window.devicePixelRatio;
      canvas.height = parent.clientHeight * window.devicePixelRatio;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
      }
      drawFrame(Math.round(currentFrameRef.current));
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Freezes Hero in place: wheel event directly scrubs through all 120 frames smoothly
  // Slower, cinematic scroll speed calibrated so video does not finish too quickly
  // Only after video finishes (progress = 1.0) does scroll proceed downward to next section
  // When scrolling back up, video plays in reverse back to 0.0 before scrolling above
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const onWheel = (e: WheelEvent) => {
      const rect = hero.getBoundingClientRect();
      const inView = rect.top <= 10 && rect.bottom >= window.innerHeight * 0.8;
      if (!inView) return;

      const delta = e.deltaY;
      const scrollingDown = delta > 0;
      const scrollingUp = delta < 0;

      if (scrollingDown && progressRef.current < 1) {
        e.preventDefault();
        // Calibrated balanced scroll step: slightly faster and more responsive
        const step = Math.min(Math.max(Math.abs(delta) / 6000, 0.0025), 0.0125);
        const next = Math.min(progressRef.current + step, 1);
        progressRef.current = next;

        targetFrameRef.current = Math.min(
          Math.floor(next * (TOTAL_FRAMES - 1)),
          TOTAL_FRAMES - 1
        );
      } else if (scrollingUp && progressRef.current > 0) {
        // Only scrub video backward when page is scrolled back to the top
        if (window.scrollY <= 5) {
          e.preventDefault();
          const step = Math.min(Math.max(Math.abs(delta) / 6000, 0.0025), 0.0125);
          const next = Math.max(progressRef.current - step, 0);
          progressRef.current = next;

          targetFrameRef.current = Math.min(
            Math.floor(next * (TOTAL_FRAMES - 1)),
            TOTAL_FRAMES - 1
          );
        }
      }
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      const rect = hero.getBoundingClientRect();
      const inView = rect.top <= 10 && rect.bottom >= window.innerHeight * 0.8;
      if (!inView) return;

      const touchY = e.touches[0].clientY;
      const delta = touchStartY - touchY;
      touchStartY = touchY;

      if (delta > 0 && progressRef.current < 1) {
        if (e.cancelable) e.preventDefault();
        const step = Math.min(Math.max(Math.abs(delta) / 600, 0.003), 0.013);
        const next = Math.min(progressRef.current + step, 1);
        progressRef.current = next;
        targetFrameRef.current = Math.min(
          Math.floor(next * (TOTAL_FRAMES - 1)),
          TOTAL_FRAMES - 1
        );
      } else if (delta < 0 && progressRef.current > 0) {
        if (window.scrollY <= 5) {
          if (e.cancelable) e.preventDefault();
          const step = Math.min(Math.max(Math.abs(delta) / 600, 0.003), 0.013);
          const next = Math.max(progressRef.current - step, 0);
          progressRef.current = next;
          targetFrameRef.current = Math.min(
            Math.floor(next * (TOTAL_FRAMES - 1)),
            TOTAL_FRAMES - 1
          );
        }
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  // Dynamic parallax dimming & subtle scale-down as the About section overlaps
  const dimOpacity =
    typeof window !== "undefined" && window.innerHeight > 0
      ? Math.min((scrollY / window.innerHeight) * 0.5, 0.4)
      : 0;
  const scale =
    typeof window !== "undefined" && window.innerHeight > 0
      ? Math.max(1 - (scrollY / window.innerHeight) * 0.04, 0.96)
      : 1;

  return (
    <section
      id="hero"
      ref={heroRef}
      className="sticky top-0 z-0 w-full h-screen min-h-[600px] bg-[#1A1816] overflow-hidden select-none"
      aria-label="Aavrit Packaging Hero Manufacturing"
    >
      {/* 3D Parallax Media Container */}
      <div
        className="w-full h-full will-change-transform origin-center"
        style={{ transform: `scale(${scale})` }}
      >
        {/* 1. Image Mode */}
        {isImageMode ? (
          <div className="absolute inset-0 w-full h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={data?.imageUrl && data.imageUrl.trim() !== "" ? data.imageUrl : "/home/company img.png"}
              alt={data?.title || "Aavrit Corrugated Packaging"}
              className="w-full h-full object-cover object-center block"
            />
            {/* Optional Ambient Gradient and Hero Text if configured */}
            {data?.title && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40 flex items-center justify-center p-6 sm:p-12 text-center">
                <div className="max-w-4xl space-y-4">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-[#D1B48C]/20 border border-[#D1B48C]/40 text-[#D1B48C] text-xs font-bold uppercase tracking-widest">
                    Industrial Packaging Excellence
                  </span>
                  <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
                    {data.title}
                  </h1>
                  {data.subtitle && (
                    <p className="text-sm sm:text-lg text-white/85 max-w-2xl mx-auto font-normal leading-relaxed">
                      {data.subtitle}
                    </p>
                  )}
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    {data.primaryButtonText && (
                      <Link
                        href={data.primaryButtonLink || "/products"}
                        className="px-6 py-3 rounded-xl bg-[#E97835] hover:bg-[#d46726] text-white text-xs sm:text-sm font-bold transition-all shadow-lg flex items-center gap-2"
                      >
                        <span>{data.primaryButtonText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                    {data.secondaryButtonText && (
                      <Link
                        href={data.secondaryButtonLink || "/contact"}
                        className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 text-xs sm:text-sm font-bold transition-all"
                      >
                        <span>{data.secondaryButtonText}</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : isCustomVideo && data?.videoUrl && data.videoUrl.trim() !== "" ? (
          /* 2. Custom Uploaded Video File (MP4/WebM) */
          <div className="absolute inset-0 w-full h-full">
            <video
              src={data.videoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center block"
            />
          </div>
        ) : (
          /* 3. Default Interactive 120-Frame Scroll Scrubbing Video */
          <div className="absolute inset-0 w-full h-full">
            <canvas
              ref={canvasRef}
              className="w-full h-full object-cover object-center block"
            />
          </div>
        )}
      </div>

      {/* Cinematic Parallax Darkening Vignette as About Us card overlaps */}
      <div
        className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-75 z-10"
        style={{ opacity: dimOpacity }}
      />
    </section>
  );
}
