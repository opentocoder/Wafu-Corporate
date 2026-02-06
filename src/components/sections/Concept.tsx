"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function Concept() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="concept" ref={ref} className="washi-bg py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 flex flex-col items-center"
        >
          <h2 className="writing-vertical-rl writing-vertical-rl-responsive font-mincho text-2xl tracking-[0.3em] text-sumi md:text-3xl" style={{ lineHeight: 2 }}>
            コンセプト
          </h2>
          <div className="gold-separator" />
        </motion.div>

        {/* Content - Asymmetric Layout */}
        <div className="grid gap-12 md:grid-cols-5 md:gap-16">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="md:col-span-2"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=800&q=80')",
                }}
              />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="flex flex-col justify-center md:col-span-3"
          >
            <h3 className="font-mincho text-xl tracking-[0.2em] text-sumi md:text-2xl">
              想い
            </h3>
            <div className="gold-line" />
            <p className="mt-6 text-sm leading-[2.2] tracking-wider text-sumi/70">
              私たちは、日本の伝統文化が持つ深い美意識と精神性を大切にしながら、
              現代社会のニーズに応える新しい価値を創造してまいります。
            </p>
            <p className="mt-4 text-sm leading-[2.2] tracking-wider text-sumi/70">
              千年の歴史が育んだ「和」の精神。
              それは、自然との調和、人と人との繋がり、そしてものづくりへの敬意。
              この美しい伝統を次の世代へと紡いでいくことが、私たちの使命です。
            </p>
            <p className="mt-4 text-sm leading-[2.2] tracking-wider text-sumi/70">
              侘び寂びの美学、間の取り方、四季の移ろいを感じる心。
              日本人が大切にしてきたこれらの感性を、
              現代のビジネスや暮らしの中に活かしてまいります。
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
