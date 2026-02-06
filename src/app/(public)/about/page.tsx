"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const companyInfo = [
  { label: "社名", value: "株式会社サンプル" },
  { label: "所在地", value: "〒100-0001 東京都千代田区千代田1-1-1" },
  { label: "設立", value: "令和二年（2020年）四月" },
  { label: "代表者", value: "代表取締役 山田 太郎" },
  { label: "資本金", value: "1,000万円" },
  { label: "事業内容", value: "伝統工芸支援、文化体験企画、空間デザイン、海外文化交流、地域活性化、コンサルティング" },
  { label: "従業員数", value: "25名（2026年1月現在）" },
  { label: "TEL", value: "03-1234-5678" },
  { label: "FAX", value: "03-1234-5679" },
];

const history = [
  { year: "2020", event: "東京都千代田区にて設立" },
  { year: "2021", event: "伝統工芸支援プロジェクト開始" },
  { year: "2022", event: "京都支社開設。文化体験事業を本格展開" },
  { year: "2023", event: "海外文化交流事業を開始。パリにて日本文化展を開催" },
  { year: "2024", event: "地域活性化コンサルティング事業を開始" },
  { year: "2025", event: "年間文化イベント来場者数10万人を達成" },
  { year: "2026", event: "新たな挑戦へ" },
];

export default function AboutPage() {
  const infoRef = useRef(null);
  const historyRef = useRef(null);
  const messageRef = useRef(null);
  const infoInView = useInView(infoRef, { once: true, margin: "-100px" });
  const historyInView = useInView(historyRef, { once: true, margin: "-100px" });
  const messageInView = useInView(messageRef, { once: true, margin: "-80px" });

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="washi-bg py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h1 className="font-mincho text-3xl tracking-[0.3em] text-sumi md:text-4xl">
            会社概要
          </h1>
          <div className="gold-separator" />
        </div>
      </section>

      {/* Company Info Table */}
      <section ref={infoRef} className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={infoInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <dl className="divide-y divide-sumi/10">
              {companyInfo.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={infoInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-4 sm:gap-4"
                >
                  <dt className="text-xs font-bold tracking-[0.2em] text-sumi/50">{item.label}</dt>
                  <dd className="text-sm tracking-wider text-sumi/80 sm:col-span-3">{item.value}</dd>
                </motion.div>
              ))}
            </dl>
          </motion.div>
        </div>
      </section>

      {/* CEO Message */}
      <section ref={messageRef} className="washi-bg py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={messageInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <h2 className="font-mincho text-xl tracking-[0.2em] text-sumi">代表挨拶</h2>
            <div className="gold-separator" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={messageInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="mx-auto mt-8 max-w-2xl"
          >
            <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
              <div className="h-32 w-32 shrink-0 overflow-hidden rounded-full bg-sumi/10">
                <div
                  className="h-full w-full bg-cover bg-center"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80')" }}
                />
              </div>
              <div>
                <p className="text-sm leading-[2.2] tracking-wider text-sumi/70">
                  日本には、千年以上にわたって受け継がれてきた美意識と技術があります。
                  それは単なる「古いもの」ではなく、時代を超えて人々の心を動かし続ける普遍的な価値です。
                </p>
                <p className="mt-4 text-sm leading-[2.2] tracking-wider text-sumi/70">
                  私たちは、この日本の伝統文化を守りながら、
                  現代の暮らしやビジネスの中に活かすことで、
                  より豊かな社会の実現を目指してまいります。
                </p>
                <p className="mt-6 text-right font-mincho text-sm tracking-[0.15em] text-sumi">
                  代表取締役 山田 太郎
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* History Timeline */}
      <section ref={historyRef} className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={historyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-12 text-center"
          >
            <h2 className="font-mincho text-xl tracking-[0.2em] text-sumi">沿革</h2>
            <div className="gold-separator" />
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-[60px] top-0 h-full w-px bg-kin/30 sm:left-[80px]" />

            {history.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                animate={historyInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex gap-6 pb-8 sm:gap-8"
              >
                <span className="w-[60px] shrink-0 text-right font-mincho text-sm tracking-wider text-sumi/50 sm:w-[80px]">
                  {item.year}
                </span>
                <div className="relative">
                  <div className="absolute -left-[15px] top-2 h-2 w-2 rounded-full bg-kin sm:-left-[17px]" />
                  <p className="text-sm tracking-wider text-sumi/70">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
