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

export function NewsListClient({ posts }: { posts: Post[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div className="pt-20">
      <section className="washi-bg py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h1 className="font-mincho text-3xl tracking-[0.3em] text-sumi md:text-4xl">お知らせ</h1>
          <div className="gold-separator" />
        </div>
      </section>

      <section ref={ref} className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="space-y-0">
            {posts.map((item, i) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
              >
                <Link
                  href={`/news/${item.slug}`}
                  className="group flex flex-col gap-2 border-b border-sumi/10 py-6 transition-colors hover:bg-sakura/30 sm:flex-row sm:items-center sm:gap-6"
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
        </div>
      </section>
    </div>
  );
}
