"use client";

import React, { useState, useRef, useEffect } from "react";

interface AnimatedWaveHeadingProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "span" | "div";
  triggerOnScroll?: boolean;
}

export default function AnimatedWaveHeading({
  text,
  className = "",
  as: Component = "span",
  triggerOnScroll = true,
}: AnimatedWaveHeadingProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const containerRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const hasTriggeredScroll = useRef<boolean>(false);

  const words = (text || "").split(" ");
  const totalChars = (text || "").replace(/\s+/g, "").length;

  const triggerAnimation = () => {
    // Clear any existing reset timer
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    // Re-trigger animation cleanly
    setAnimKey((prev) => prev + 1);
    setIsAnimating(true);

    // Auto-reset isAnimating after wave finishes (stagger + duration)
    // 38ms per char + 1200ms wave duration + 100ms buffer
    const totalDurationMs = totalChars * 38 + 1300;
    timerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, totalDurationMs);
  };

  // Automatic wave animation when scrolling into viewport
  useEffect(() => {
    if (!triggerOnScroll || typeof window === "undefined") return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasTriggeredScroll.current) {
          hasTriggeredScroll.current = true;
          // Small 150ms gentle delay so heading is fully visible before wave ripples
          setTimeout(() => {
            triggerAnimation();
          }, 150);
        }
      },
      {
        threshold: 0.35,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [triggerOnScroll]);

  let globalCharIndex = 0;
  const isBlock =
    Component === "h1" ||
    Component === "h2" ||
    Component === "h3" ||
    Component === "h4" ||
    Component === "div";

  return (
    <Component
      ref={containerRef as any}
      onMouseEnter={triggerAnimation}
      className={`${isBlock ? "block" : "inline-block"} cursor-default select-none ${className}`}
    >
      <span key={animKey} className="inline">
        {words.map((word, wordIdx) => (
          <span
            key={wordIdx}
            className="inline-block whitespace-nowrap mr-[0.28em] last:mr-0"
          >
            {word.split("").map((char, charIdx) => {
              const delay = globalCharIndex * 0.038; // 38ms stagger per character
              globalCharIndex++;

              return (
                <span
                  key={charIdx}
                  className={`inline-block will-change-transform ${
                    isAnimating ? "animate-text-wave" : ""
                  }`}
                  style={{
                    animationDelay: isAnimating ? `${delay}s` : undefined,
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </Component>
  );
}
