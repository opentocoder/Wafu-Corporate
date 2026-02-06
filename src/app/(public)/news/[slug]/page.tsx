import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({
    where: { slug },
    select: { title: true, content: true, published: true },
  });
  if (!post || !post.published) return { title: "お知らせ" };
  return {
    title: post.title,
    description: post.content.slice(0, 120),
  };
}

const categoryColors: Record<string, string> = {
  "お知らせ": "bg-ai/10 text-ai",
  "イベント": "bg-shu/10 text-shu",
  "メディア": "bg-oitake/10 text-oitake",
};

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();

  return (
    <div className="pt-20">
      <section className="washi-bg py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-4">
            <time className="text-xs tracking-wider text-sumi/40">{post.date}</time>
            <span className={`inline-block rounded px-2 py-0.5 text-[10px] tracking-wider ${categoryColors[post.category] || ""}`}>
              {post.category}
            </span>
          </div>
          <h1 className="font-mincho text-2xl leading-relaxed tracking-[0.1em] text-sumi md:text-3xl">
            {post.title}
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-sm leading-[2.5] tracking-wider text-sumi/70">
            {post.content.split("。").filter(Boolean).map((sentence, i) => (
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
