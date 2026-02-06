import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";

export default async function PostsListPage() {
  const posts = await prisma.post.findMany({
    orderBy: { date: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-mincho text-xl tracking-[0.2em] text-sumi">
          投稿管理
        </h1>
        <Link
          href="/admin/posts/new"
          className="bg-tetsukon px-5 py-2 text-xs tracking-[0.2em] text-kinari transition-opacity hover:opacity-90"
        >
          新規投稿
        </Link>
      </div>

      <div className="mt-6 divide-y divide-sumi/10 border border-sumi/10 bg-kinari">
        {posts.map((post) => (
          <div key={post.id} className="flex items-center justify-between px-5 py-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3">
                <p className="truncate text-sm tracking-wider text-sumi">
                  {post.title}
                </p>
                {!post.published && (
                  <span className="shrink-0 text-xs text-sumi/30">下書き</span>
                )}
              </div>
              <div className="mt-1 flex items-center gap-3 text-xs text-sumi/40">
                <span>{post.date}</span>
                <span>{post.category}</span>
                <span>/{post.slug}</span>
              </div>
            </div>
            <div className="ml-4 flex items-center gap-4">
              <Link
                href={`/admin/posts/${post.id}/edit`}
                className="text-xs tracking-wider text-ai hover:underline"
              >
                編集
              </Link>
              <DeleteButton id={post.id} />
            </div>
          </div>
        ))}
        {posts.length === 0 && (
          <p className="px-5 py-6 text-center text-xs text-sumi/40">
            投稿はありません
          </p>
        )}
      </div>
    </div>
  );
}
