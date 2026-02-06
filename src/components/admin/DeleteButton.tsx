"use client";

import { deletePost } from "@/app/admin/_actions/posts";

export function DeleteButton({ id }: { id: string }) {
  async function handleDelete() {
    if (!confirm("この投稿を削除してもよろしいですか？")) return;
    await deletePost(id);
  }

  return (
    <button
      onClick={handleDelete}
      className="text-xs tracking-wider text-shu/60 hover:text-shu"
    >
      削除
    </button>
  );
}
