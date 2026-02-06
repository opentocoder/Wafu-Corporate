"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    title: "伝統工芸支援",
    description: "日本各地の伝統工芸品の保存・継承を支援し、職人の技術を次世代へつなぎます。",
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",
  },
  {
    title: "文化体験企画",
    description: "茶道、華道、書道など、日本の伝統文化を体験できるイベントやワークショップを企画運営いたします。",
    image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=600&q=80",
  },
  {
    title: "空間デザイン",
    description: "和の美意識を取り入れた空間設計を行い、伝統と現代が調和する場を創造いたします。",
    image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=600&q=80",
  },
  {
    title: "海外文化交流",
    description: "日本文化の海外発信と国際交流事業を通じて、文化の架け橋となります。",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
  },
  {
    title: "地域活性化",
    description: "地方の伝統文化や資源を活かした地域活性化プロジェクトを推進いたします。",
    image: "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=600&q=80",
  },
  {
    title: "コンサルティング",
    description: "日本の美意識やおもてなしの精神を企業経営に取り入れるコンサルティングを提供いたします。",
    image: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=600&q=80",
  },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="bg-shironeri py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 flex flex-col items-center"
        >
          <h2 className="writing-vertical-rl writing-vertical-rl-responsive font-mincho text-2xl tracking-[0.3em] text-sumi md:text-3xl" style={{ lineHeight: 2 }}>
            事業内容
          </h2>
          <div className="gold-separator" />
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${service.image}')` }}
                />
              </div>

              {/* Text */}
              <div className="mt-4">
                <h3 className="font-mincho text-base tracking-[0.15em] text-sumi transition-colors group-hover:text-shu">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-[2] tracking-wider text-sumi/60">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
