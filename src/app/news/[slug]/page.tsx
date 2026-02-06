import Link from "next/link";
import { notFound } from "next/navigation";
import { newsItems } from "@/lib/news";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) return { title: "お知らせ" };
  return {
    title: item.title,
    description: item.content.slice(0, 120),
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) notFound();

  const categoryColors: Record<string, string> = {
    "お知らせ": "bg-ai/10 text-ai",
    "イベント": "bg-shu/10 text-shu",
    "メディア": "bg-oitake/10 text-oitake",
  };

  return (
    <div className="pt-20">
      <section className="washi-bg py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-4">
            <time className="text-xs tracking-wider text-sumi/40">{item.date}</time>
            <span className={`inline-block rounded px-2 py-0.5 text-[10px] tracking-wider ${categoryColors[item.category] || ""}`}>
              {item.category}
            </span>
          </div>
          <h1 className="font-mincho text-2xl leading-relaxed tracking-[0.1em] text-sumi md:text-3xl">
            {item.title}
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-sm leading-[2.5] tracking-wider text-sumi/70">
            {item.content.split("。").filter(Boolean).map((sentence, i) => (
              <p key={i} className="mb-4">{sentence}。</p>
            ))}
          </div>

          <div className="gold-line mt-12" />

          <div className="mt-8 text-center">
            <Link
              href="/news"
              className="inline-block border-b border-sumi/30 pb-1 text-xs tracking-[0.2em] text-sumi/60 transition-colors hover:border-shu hover:text-shu"
            >
              お知らせ一覧に戻る
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
