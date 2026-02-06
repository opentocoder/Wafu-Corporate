"use client";

import { useActionState } from "react";
import type { Post } from "@/generated/prisma/client";

type Props = {
  post?: Pick<Post, "id" | "title" | "slug" | "date" | "category" | "content" | "published">;
  action: (formData: FormData) => Promise<void | { error: string }>;
};

export function PostForm({ post, action }: Props) {
  const [, formAction, pending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      await action(formData);
    },
    null
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="title" className="block text-xs tracking-[0.15em] text-sumi/60">
          タイトル
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={post?.title}
          className="mt-1 w-full border border-sumi/15 bg-kinari px-3 py-2 text-sm tracking-wider text-sumi outline-none focus:border-sumi/30"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="slug" className="block text-xs tracking-[0.15em] text-sumi/60">
            スラッグ
          </label>
          <input
            id="slug"
            name="slug"
            type="text"
            required
            defaultValue={post?.slug}
            className="mt-1 w-full border border-sumi/15 bg-kinari px-3 py-2 text-sm tracking-wider text-sumi outline-none focus:border-sumi/30"
          />
        </div>
        <div>
          <label htmlFor="date" className="block text-xs tracking-[0.15em] text-sumi/60">
            日付
          </label>
          <input
            id="date"
            name="date"
            type="text"
            required
            placeholder="2026.01.01"
            defaultValue={post?.date}
            className="mt-1 w-full border border-sumi/15 bg-kinari px-3 py-2 text-sm tracking-wider text-sumi outline-none focus:border-sumi/30"
          />
        </div>
      </div>

      <div>
        <label htmlFor="category" className="block text-xs tracking-[0.15em] text-sumi/60">
          カテゴリー
        </label>
        <select
          id="category"
          name="category"
          defaultValue={post?.category ?? "お知らせ"}
          className="mt-1 w-full border border-sumi/15 bg-kinari px-3 py-2 text-sm tracking-wider text-sumi outline-none focus:border-sumi/30"
        >
          <option value="お知らせ">お知らせ</option>
          <option value="イベント">イベント</option>
          <option value="メディア">メディア</option>
        </select>
      </div>

      <div>
        <label htmlFor="content" className="block text-xs tracking-[0.15em] text-sumi/60">
          内容
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={8}
          defaultValue={post?.content}
          className="mt-1 w-full border border-sumi/15 bg-kinari px-3 py-2 text-sm leading-[2] tracking-wider text-sumi outline-none focus:border-sumi/30"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          id="published"
          name="published"
          type="checkbox"
          defaultChecked={post?.published ?? true}
          className="accent-tetsukon"
        />
        <label htmlFor="published" className="text-xs tracking-wider text-sumi/60">
          公開する
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="bg-tetsukon px-8 py-2.5 text-xs tracking-[0.2em] text-kinari transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "保存中..." : "保存"}
      </button>
    </form>
  );
}
