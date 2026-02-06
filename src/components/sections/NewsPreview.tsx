"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const categoryColors: Record<string, string> = {
  "お知らせ": "bg-ai/10 text-ai",
  "イベント": "bg-shu/10 text-shu",
  "メディア": "bg-oitake/10 text-oitake",
};

type Post = { slug: string; title: string; date: string; category: string };

export function NewsPreview({ posts }: { posts: Post[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="news" ref={ref} className="py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 flex flex-col items-center"
        >
          <h2 className="writing-vertical-rl writing-vertical-rl-responsive font-mincho text-2xl tracking-[0.3em] text-sumi md:text-3xl" style={{ lineHeight: 2 }}>
            お知らせ
          </h2>
          <div className="gold-separator" />
        </motion.div>

        {/* News List */}
        <div className="space-y-0">
          {posts.slice(0, 4).map((item, i) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
            >
              <Link
                href={`/news/${item.slug}`}
                className="group flex flex-col gap-2 border-b border-sumi/10 py-5 transition-colors hover:bg-sakura/30 sm:flex-row sm:items-center sm:gap-6"
              >
                <time className="shrink-0 text-xs tracking-wider text-sumi/40">{item.date}</time>
                <span className={`shrink-0 inline-block rounded px-2 py-0.5 text-[10px] tracking-wider ${categoryColors[item.category] || ""}`}>
                  {item.category}
                </span>
                <span className="text-sm tracking-wider text-sumi/70 transition-colors group-hover:text-shu">
                  {item.title}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-center"
        >
          <Link
            href="/news"
            className="inline-block border-b border-sumi/30 pb-1 text-xs tracking-[0.2em] text-sumi/60 transition-colors hover:border-shu hover:text-shu"
          >
            すべてのお知らせを見る
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
