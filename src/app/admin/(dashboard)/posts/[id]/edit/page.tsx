import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { PostForm } from "@/components/admin/PostForm";
import { updatePost } from "@/app/admin/_actions/posts";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: Props) {
  const { id } = await params;
  const post = await prisma.post.findUnique({ where: { id } });

  if (!post) notFound();

  const action = updatePost.bind(null, post.id);

  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <Link
          href="/admin/posts"
          className="text-xs tracking-wider text-sumi/40 hover:text-sumi/60"
        >
          ← 一覧へ戻る
        </Link>
        <h1 className="font-mincho text-xl tracking-[0.2em] text-sumi">
          投稿編集
        </h1>
      </div>
      <div className="max-w-2xl border border-sumi/10 bg-kinari p-6">
        <PostForm post={post} action={action} />
      </div>
    </div>
  );
}
