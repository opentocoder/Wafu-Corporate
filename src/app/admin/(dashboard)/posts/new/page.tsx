import { PostForm } from "@/components/admin/PostForm";
import { createPost } from "@/app/admin/_actions/posts";
import Link from "next/link";

export default function NewPostPage() {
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
          新規投稿
        </h1>
      </div>
      <div className="max-w-2xl border border-sumi/10 bg-kinari p-6">
        <PostForm action={createPost} />
      </div>
    </div>
  );
}
