"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";

const TITLE = "伝統と革新の調和";

export function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;

    const chars = el.querySelectorAll(".char");
    gsap.fromTo(
      chars,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        delay: 0.5,
        ease: "power2.out",
      }
    );
  }, []);

  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1920&q=80')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-sumi/40" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Vertical Title - Character by character reveal */}
        <h1
          ref={titleRef}
          className="writing-vertical-rl writing-vertical-rl-responsive font-mincho text-3xl font-bold tracking-[0.3em] text-shironeri md:text-4xl lg:text-5xl"
          style={{ lineHeight: 2 }}
        >
          {TITLE.split("").map((char, i) => (
            <span key={i} className="char inline-block" style={{ opacity: 0 }}>
              {char}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
          className="text-center text-sm tracking-[0.3em] text-shironeri/80"
        >
          日本の美意識を、未来へ
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] text-shironeri/60">SCROLL</span>
        <motion.div
          animate={{ height: [0, 40, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px bg-kin/60"
        />
      </motion.div>
    </section>
  );
}
