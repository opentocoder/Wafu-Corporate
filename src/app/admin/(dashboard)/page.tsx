import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboard() {
  const [postCount, unreadCount, recentPosts] = await Promise.all([
    prisma.post.count(),
    prisma.contactSubmission.count({ where: { isRead: false } }),
    prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, title: true, date: true, category: true },
    }),
  ]);

  return (
    <div>
      <h1 className="font-mincho text-xl tracking-[0.2em] text-sumi">
        ダッシュボード
      </h1>

      {/* Stats */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="border border-sumi/10 bg-kinari p-5">
          <p className="text-xs tracking-wider text-sumi/50">投稿数</p>
          <p className="mt-2 font-mincho text-3xl text-sumi">{postCount}</p>
        </div>
        <div className="border border-sumi/10 bg-kinari p-5">
          <p className="text-xs tracking-wider text-sumi/50">
            未読お問い合わせ
          </p>
          <p className="mt-2 font-mincho text-3xl text-shu">{unreadCount}</p>
        </div>
        <div className="border border-sumi/10 bg-kinari p-5">
          <p className="text-xs tracking-wider text-sumi/50">公開ページ</p>
          <p className="mt-2 font-mincho text-3xl text-sumi">6</p>
        </div>
      </div>

      {/* Recent Posts */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-sm tracking-[0.15em] text-sumi/70">最近の投稿</h2>
          <Link
            href="/admin/posts"
            className="text-xs tracking-wider text-ai hover:underline"
          >
            すべて表示 →
          </Link>
        </div>
        <div className="mt-3 divide-y divide-sumi/10 border border-sumi/10 bg-kinari">
          {recentPosts.map((post) => (
            <div key={post.id} className="flex items-center justify-between px-5 py-3">
              <div>
                <p className="text-sm tracking-wider text-sumi">{post.title}</p>
                <p className="mt-1 text-xs text-sumi/40">{post.date}</p>
              </div>
              <span className="text-xs tracking-wider text-sumi/40">
                {post.category}
              </span>
            </div>
          ))}
          {recentPosts.length === 0 && (
            <p className="px-5 py-4 text-xs text-sumi/40">投稿はありません</p>
          )}
        </div>
      </div>
    </div>
  );
}
