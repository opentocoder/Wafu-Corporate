"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const transportInfo = [
  {
    method: "電車でお越しの場合",
    details: [
      "東京メトロ千代田線「二重橋前駅」より 徒歩5分",
      "JR東京駅 丸の内南口より 徒歩10分",
      "都営三田線「日比谷駅」より 徒歩8分",
    ],
  },
  {
    method: "お車でお越しの場合",
    details: [
      "首都高速都心環状線「霞が関IC」より 約5分",
      "近隣にコインパーキングがございます",
    ],
  },
];

export default function AccessPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div className="pt-20">
      <section className="washi-bg py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h1 className="font-mincho text-3xl tracking-[0.3em] text-sumi md:text-4xl">アクセス</h1>
          <div className="gold-separator" />
        </div>
      </section>

      <section ref={ref} className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="aspect-square overflow-hidden bg-shironeri">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.828030785498!2d139.7528!3d35.6852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDQxJzA2LjciTiAxMznCsDQ1JzEwLjEiRQ!5e0!3m2!1sja!2sjp!4v1706000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="アクセスマップ"
                />
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              <h2 className="font-mincho text-lg tracking-[0.2em] text-sumi">所在地</h2>
              <div className="gold-line" />
              <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed tracking-wider text-sumi/70">
                <p>〒100-0001</p>
                <p>東京都千代田区千代田1-1-1</p>
                <p className="mt-4">
                  TEL:{" "}
                  <a href="tel:03-1234-5678" className="text-ai transition-colors hover:text-shu">
                    03-1234-5678
                  </a>
                </p>
                <p>FAX: 03-1234-5679</p>
              </address>

              <div className="mt-10">
                <h2 className="font-mincho text-lg tracking-[0.2em] text-sumi">交通案内</h2>
                <div className="gold-line" />
                {transportInfo.map((t) => (
                  <div key={t.method} className="mt-6">
                    <h3 className="text-xs font-bold tracking-[0.15em] text-sumi/60">{t.method}</h3>
                    <ul className="mt-2 space-y-1">
                      {t.details.map((d) => (
                        <li key={d} className="text-xs leading-relaxed tracking-wider text-sumi/60">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
